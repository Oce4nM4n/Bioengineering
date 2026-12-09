# BIO6 — Exam Problem-Solving Workflows

**Module:** BIO6 — AI and big data in biology  
**Exam list:** List_exam_questions_BIO5.pdf (16 items, E1–E16) plus 14 live Vevox polls P01–P14  
**Prepared:** 2026-12-09  
**Scope:** Built only from source files under `src/bio6/` — `module.json`, `topics.json`, `source-items.json`, `parts/exam.json`, `parts/source-items.json`, `parts/formulas-*.json`, `parts/practice-*.json`, `parts/examples-*.json`, `parts/theory-*.json`, `calculators/*.js`, and `sims/*.js`. Nothing under `src/` was modified. Calculator IDs, question IDs, topic IDs, and sim IDs below match the registered source values exactly.  
**Practice questions covered:** 39 (all `bio6-q-*-*-*` IDs in `src/bio6/parts/practice-*.json`).

---

## Contents

1. [Module overview & exam structure](#1-module-overview--exam-structure)
2. [How to use this document](#2-how-to-use-this-document)
3. [Per-topic deep dives (all 10 topics)](#3-per-topic-deep-dives-all-10-topics)
4. [Per-practice-question deep dives (all 39 questions)](#4-per-practice-question-deep-dives-all-39-questions)
5. [Calculator coverage matrix](#5-calculator-coverage-matrix)
6. [Calculator gap analysis](#6-calculator-gap-analysis)
7. [Worked problem workflows A–F](#7-worked-problem-workflows-a--f)
8. [Quick reference tables](#8-quick-reference-tables)
9. [Exam-day checklist](#9-exam-day-checklist)
10. [Source manifest](#10-source-manifest)
11. [Traps that cost marks](#11-traps-that-cost-marks)

---

# 1. Module overview & exam structure

## 1.1 What BIO6 is about

BIO6 treats biology as an extreme-scale information problem and follows how big biological data and machine learning are combined to move from description to prediction to design. It builds from the AI/ML/DL taxonomy and classical methods through training, validation and neural architectures to AlphaFold, Transformers, diffusion models and de novo protein design, closing with therapeutic case studies, quantum-assisted peptide design, and the ethics of AI in the biosciences.

The module's exam-tested core is precisely this bridge: matching a data type, a model family and a biological task. The exam itself is mostly multiple choice plus short "why/how" justification — not one of the 30 analysed items (16 exam-list items E1–E16 plus 14 live polls P01–P14) asks for arithmetic or a derivation. Your drilling target is reading the CASP/GDT bars and the loss curves, not computing from them.

### Sources

- `BIO6 - AI and big data in biology_2026_Fall.pdf` — BIO6 lecture slides (117 pages), slides s-01 through s-20
- `List_exam_questions_BIO5.pdf` — BIO6 exam-question list (16 questions; the filename is wrong, the content is AI)

## 1.2 Exam shape

| Item | Detail |
|---|---|
| Total listed items | 16 exam-list items (E1–E16) |
| Polls | 14 live Vevox polls (P01–P14), session 118-309-615 |
| Multiple choice | 9 items: E1, E2, E5, E6, E7, E8, E11, E12, E13 (no option sets printed) |
| Conceptual | 6 items: E3, E4, E9, E14, E15, E16 |
| Discussion | 1 item: E10 (dataset bias toward well-studied proteins) |
| Arithmetic / derivation | Zero — every number is a memorised constant with units |
| Poll format | 11 four-option, 3 open; none asks for a computed quantity |
| Polls never rendered | P03, P04, P14 results unavailable; P09 results body empty; p-024/p-025 and p-064/p-066 show placeholder values |

### What the skills table marks

- 9 of 16 items test recall
- 7 test explanation
- 2 test comparison of taxonomies (E8 and E11: AI/ML/DL nesting; supervised/unsupervised/reinforcement learning)
- 3 of 14 polls are open response

## 1.3 The 16 exam-list items

| ID | Label | Question (verbatim) | Type | Primary topic |
|---|---|---|---|---|
| `ex-q01` | 1. | DeepMind's AlphaFold is known for its breakthrough in which area? | MC | Protein structure prediction |
| `ex-q02` | 2. | Which data type often requires AI and big data techniques for analysis in proteomics? | MC | Omics and big data |
| `ex-q03` | 3. | How do neural networks help in predicting protein structures? | Conceptual | Neural networks for biology |
| `ex-q04` | 4. | Why is big data crucial for protein-protein interaction studies? | Conceptual | Omics and big data |
| `ex-q05` | 5. | Which of the following databases is commonly used for retrieving protein structures for AI modeling? | MC | Protein structure prediction |
| `ex-q06` | 6. | Which of the following best describes the main challenge of protein folding that AI aims to tackle? | MC | Protein structure prediction |
| `ex-q07` | 7. | What feature do many deep learning models in protein science leverage for sequence pattern recognition? | MC | Neural networks for biology |
| `ex-q08` | 8. | Which statement best describes the relationship between AI, ML and DL? | MC | ML foundations and methods |
| `ex-q09` | 9. | Transfer learning — main advantage in protein prediction? | Conceptual | ML foundations and methods |
| `ex-q10` | 10. | Pitfall of training AI on protein databases biased toward well-studied proteins? | Discussion | Quantum computing, ethics and outlook |
| `ex-q11` | 11. | Differentiate Supervised, Unsupervised and Reinforcement Learning? | MC | ML foundations and methods |
| `ex-q12` | 12. | Best description of Neural Networks in ML? | MC | ML foundations and methods / Neural networks for biology |
| `ex-q13` | 13. | Best description of overfitting? | MC | Model training and validation |
| `ex-q14` | 14. | Why split data into training, validation and test sets? | Conceptual | Model training and validation |
| `ex-q15` | 15. | Role of "attention" in Transformers? | Conceptual | Transformers and attention |
| `ex-q16` | 16. | How does a "denoising diffusion" model operate? | Conceptual | Diffusion and generative models |

Note: E3 and E12 each touch two topics (E3: neural networks + structure prediction; E12: neural networks within ML), which is why topic tiers sum to 32 touches over 30 items.

## 1.4 Topic tiers (from the exam analysis)

A topic's tier follows how many of the 30 analysed items touch it: 3 or more = high, 1 or 2 = medium, none = low.

| Tier | Topics | Items | Count |
|---|---|---|---|
| High | Protein structure prediction | E1, E3, E5, E6, P10, P11, P12 | 7 |
| High | Model training and validation | E13, E14, P05, P06, P09 | 5 |
| High | ML foundations and methods | E8, E9, E11, E12, P08 | 5 |
| High | Omics and big data | E2, E4, P03, P04 | 4 |
| High | Neural networks for biology | E3, E7, E12, P07 | 4 |
| Medium | AI in biology | P01, P02 | 2 |
| Medium | Transformers and attention | E15, P13 | 2 |
| Medium | Quantum computing, ethics and outlook | E10, P14 | 2 |
| Medium | Diffusion and generative models | E16 | 1 |
| Low | De novo design and therapeutics | (none) | 0 |

Low priority means **zero exam priority**, not that the material does not matter — the 2024 Nobel Prize in Chemistry, snakebite burden, pMHC minibinders and CAR-T are real course content kept for context.

## 1.5 Zero-exam-coverage areas (learn the headline constant only)

These areas have substantial lecture content but no exam-list item:

- MoleculeNet benchmarks (QM9 133,885 compounds; SAMPL 437,829)
- AlphaGenome (reading regulatory DNA, announced 28 January 2026)
- Quantum computing platforms and the hybrid quantum-classical MHC-peptide pipeline (TENT-VAE)
- CAR-T and snakebite-antitoxin experiments
- The codon table (64 codons, 3 STOP)
- pLDDT and PAE per-residue / pairwise confidence
- DTU industry collaborations

## 1.6 Key constants to memorise (with units)

| Constant | Value | Where used |
|---|---|---|
| GDT scale | 0–100 | Protein structure prediction |
| CASP7–CASP12 band | ~34 / 41 / 34 / 30 / 30 / 41 GDT (flat) | E1, E5, E6 |
| AlphaFold CASP13 | ~57 GDT | E1 |
| AlphaFold2 CASP14 | ~87 GDT | E1 |
| AlphaFold DB | ~200 million protein structures | E5 |
| Codons | 64 total, 3 STOP, AUG start | Protein structure prediction |
| Shannon entropy max (DNA) | log₂4 = 2 bits/base | Omics / AI framing |
| Human genome | 3×10⁹ bases | AI framing |
| QM9 | 133,885 compounds | Omics context |
| SAMPL | 437,829 | Omics context |
| Training time speed-up | 12 h → 0.5 h on 8 GPUs | Transformers context |
| BLEU | 28.4 / 41.8 | Transformers context |
| Qubit count | >1000 qubits | Quantum context |
| Snakebite envenomings | 1.8–2.7 million / year | De novo context |
| Hybridoma vs mimibinder | 6 months vs 1 month | De novo context |
| Venom binder survival | 100 / 100 / 60 / 80 % at 1:10 and 1:5 | De novo context |
| A375 confluence (untreated) | ~375–420 % of baseline | De novo context |
| A375 confluence (CAR-T) | ~55–65 % of baseline | De novo context |
| Cross-validation | 5 folds + 1 held-out test block | Training & validation |
| Learning paradigms | Supervised, unsupervised, reinforcement | ML foundations |

---

# 2. How to use this document

For every BIO6 exam question, run this five-step triage:

**Step 1 — Identify the topic.** Match the question to one of the 10 topics in Section 3 using keywords: "AlphaFold" or "CASP" → `protein-structure-prediction`; "omics" or "proteomics" → `omics-and-big-data`; "supervised/unsupervised/RL" or "SVM" → `ml-foundations-and-methods`; "overfitting" or "train/validation/test" → `model-training-and-validation`; "CNN/RNN/MLP/graph" → `neural-networks-for-biology`; "Transformer" or "attention" → `transformers-and-attention`; "diffusion" or "denoising" → `diffusion-and-generative-models`; "de novo" or "binder" → `de-novo-design-and-therapeutics`; "quantum" or "ethics" → `quantum-computing-ethics-and-outlook`; "AI framing" or "genome size" → `ai-in-biology-framing`.

**Step 2 — Decide if it's recall, explanation, or comparison.** 9 of 16 items test recall (memorised facts: GDT bands, AlphaFold numbers, database names). 7 test explanation (why: why big data matters, why split data, why attention works). 2 test comparison (E8: AI vs ML vs DL nesting; E11: supervised vs unsupervised vs RL).

**Step 3 — Pick the formula card or constant.** Open Section 3 for your topic. Most BIO6 items need no formula at all — just a memorised constant with units (Section 1.6). Where a formula card exists (GDT score, scaled dot-product attention, forward/reverse diffusion), it is listed in the topic's subsection.

**Step 4 — Follow the generalized procedure.** Section 3 gives a 4-step procedure per topic. Execute it step by step; there are no calculations to shortcut.

**Step 5 — Check the traps.** Section 11 lists traps that account for most lost marks. Verify your answer against each trap that applies to your topic.

---

# 3. Per-topic deep dives (all 10 topics)

Each topic section follows the same order:

1. **Theory formula cards** — the named formulas with LaTeX in `\[...\]` display math and what each variable means.
2. **Calculators** — which calculators apply, what variables they solve and what formulas they implement.
3. **Practice questions** — the `bio6-q-*` items with id, type, difficulty and the formula(s) each needs.
4. **General procedure** — the repeatable steps for any question on this topic.
5. **Worked-example walkthrough** — how the worked examples map onto the procedure.

---

## 3.1 Topic 1 — `ai-in-biology-framing`

**Why AI in biology: from discovery to engineering** (medium). Biology as an extreme-scale information problem: DNA as a 3-billion-character codebase; the thesis that AI turns biology into an engineering discipline; the AI-in-Biosciences map of 3 capabilities, 4 application domains and 7 PROTEIN embedding tasks.

### Theory formula cards

`bio6-f-ai-in-biology-framing-genome-information` — Information content and storage size of a genome

\[
I = L \log_{2}|\Sigma|,\qquad S = \frac{I}{8}
\]

Variables: `L` genome length (bases), `|\Sigma|` alphabet size (4 DNA / 20 amino acids), `I` information content (bits), `S` storage size (bytes). When to use: turning a genome length into bits, bytes or storage size.

`bio6-f-ai-in-biology-framing-sequence-space` — Combinatorial sequence space of a protein

\[
N = n^{L},\qquad \log_{10} N = L \log_{10} n \approx 1.301\,L
\]

Variables: `n` alphabet size (20 amino acids), `L` sequence length, `N` possible sequences. When to use: showing exhaustive screening is impossible.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `genome-information-calculator` | `H`, `N`, `I`, `S` | `H = -Σ p_i log₂ p_i`; `I = NH`; `S = I/8` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-ai-in-biology-framing-1` | Calculation | easy | genome-information | `genome-information-calculator` |
| `bio6-q-ai-in-biology-framing-2` | Interpretation | medium | genome-information | `genome-information-calculator` |
| `bio6-q-ai-in-biology-framing-3` | Explanation | medium | genome-information | `genome-information-calculator` (context) |
| `bio6-q-ai-in-biology-framing-4` | Estimation | hard | sequence-space | HAND CALCULATION |

### General procedure

1. Identify whether the question is about information per base (entropy), total information (length × entropy), storage (÷ 8), or sequence-space size (`20^n`).
2. For entropy: confirm the four frequencies sum to 1, use log base 2 (bits), and apply the minus sign. Uniform composition gives the ceiling `H = log₂ 4 = 2` bits/base; any skew lowers `H`.
3. Convert bits to bytes by dividing by 8; scale by genome length or number of genomes as needed.
4. For sequence space: count residues (`n = (L - 3)/3` with one stop codon), then `log₁₀ N = n log₁₀ 20 ≈ 1.301 n`.
5. For explanation questions, name the mechanism: objective before experiment defines engineering mode; AI proposes candidates, the wet lab decides.

### Worked-example walkthrough

- `bio6-e-ai-in-biology-framing-1`: uniform genome entropy → 2 bits/base → storage. Maps to q-1 and q-2.
- `bio6-e-ai-in-biology-framing-2`: biased composition entropy vs fixed 2-bit code; entropy is symmetric in base labels (the "GC-rich is more complex" error is false). Maps to q-2.
- `bio6-e-ai-in-biology-framing-3`: discovery vs engineering mode, the three capabilities / four domains / seven PROTEIN tasks, why the wet lab stays in the loop, and why "compile the genome" is wrong (~2 % coding in humans). Maps to q-3.
- Sequence-space example (in q-4's steps): `20^140 ≈ 1.39 × 10^182`, versus `10^80` atoms; one day's `2×10^5` assays cover `≈ 1.4×10^-177` of the space → AI must compress and steer, not enumerate.

---

## 3.2 Topic 2 — `omics-and-big-data`

**Omics, multiomics and why biology is big data** (high). The omics families; heterogeneity and multimodality matter more than dataset size; integration of compound–gene–function–cell–disease data into predictive biology.

### Theory formula cards

`bio6-f-omics-and-big-data-shannon-entropy` — Shannon entropy per base and genome information content

\[
H = -\sum_{i\in\{A,C,G,T\}} p_i \log_b p_i,\qquad I = N\,H
\]

Variables: `H` entropy per base, `p_i` probability of base i, `b` logarithm base, `N` genome length, `I` total information content.

`bio6-f-omics-and-big-data-standard-error-scaling` — Standard error of the mean

\[
\mathrm{SE}(\bar{x}) = \frac{\sigma}{\sqrt{n}}
\]

Variables: `SE` standard error, `σ` standard deviation of one measurement, `n` number of independent samples.

`bio6-f-omics-and-big-data-multiomics-factorisation` — Chain-rule factorisation

\[
p(\mathrm{genes},\mathrm{proteins},\mathrm{metabolites}) = p(\mathrm{genes})\,p(\mathrm{proteins}\mid\mathrm{genes})\,p(\mathrm{metabolites}\mid\mathrm{proteins})
\]

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `genome-information-calculator` | `H`, `N`, `I`, `S` | Shannon entropy `H`, information `I=NH`, storage `S=I/8` |
| `standard-error-scaling-calculator` | SE, `σ`, `n` | `SE = σ/√n`; `n = (σ/SE)²` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-omics-and-big-data-1` | Calculation | medium | Shannon-entropy | `genome-information-calculator` |
| `bio6-q-omics-and-big-data-2` | Calculation | easy | standard-error-scaling | `standard-error-scaling-calculator` |
| `bio6-q-omics-and-big-data-3` | Interpretation | hard | multiomics-factorisation | HAND CALCULATION |
| `bio6-q-omics-and-big-data-4` | Explanation | medium | multiomics-factorisation + Shannon-entropy | HAND CALCULATION |

### General procedure

1. **Entropy question:** sum `-p_i log₂ p_i` over the four bases; pair equal frequencies to reduce arithmetic; never use log10; never drop the minus sign. Max is 2 bits/base.
2. **Information/storage:** `I = NH` bits, `S = I/8` bytes. Compare against a fixed 2-bit code (`2N` bits); the gap is redundancy, not lost information.
3. **Standard error:** `SE = σ/√n`. To halve SE, quadruple `n` (`4×` cost for `2×` precision). Reducing noise is linear (`8×` quieter → `8×` smaller SE), so it beats buying replicates.
4. **Multiomics chain rule:** factorise along the causal cascade `p(V) p(P|V) p(M|P)`. To compute a marginal, sum out hidden layers: `p(M|V) = Σ_P p(P|V) p(M|P)`. The product of marginals assumes independence — that is the error to catch.
5. **Explanation answers:** biology is big data because of heterogeneity/multimodality across coupled scales, not volume. Combining layers helps via complementary evidence (likelihood ratios multiply), not noise cancellation.

### Worked-example walkthrough

- `bio6-e-omics-and-big-data-1`: uniform vs biased genome entropy and storage (750 MB vs 739 MB). Maps to q-1.
- `bio6-e-omics-and-big-data-2`: standard error scalings; 16× more replicates → 4× better error, 8× less noise → 8× better error. Maps to q-2.
- `bio6-e-omics-and-big-data-3`: cohort chain rule, triple-positive count, marginalising the hidden protein layer, Bayes inversion, product-of-marginals error (0.132 vs 0.186). Maps to q-3.
- Explanation example (q-4): why big data means heterogeneity not volume; 2 % coding = `6×10^7` letters; ancestry estimates depend on the reference set; complementary not cancelling.

---

## 3.3 Topic 3 — `ml-foundations-and-methods`

**AI, ML and DL: taxonomy and classical methods** (high). AI ⊃ ML ⊃ DL as nested sets; supervised / unsupervised / reinforcement learning; a method-selection flowchart; classical methods (regression, SVM, gradient boosting, PCA, clustering); transfer learning.

### Theory formula cards

`bio6-f-ml-foundations-and-methods-ols-least-squares` — OLS least squares

\[
\beta_1 = \frac{S_{xy}}{S_{xx}},\qquad \beta_0 = \bar{y} - \beta_1 \bar{x},\qquad SSE = S_{yy} - \beta_1^2 S_{xx},\qquad RMSE = \sqrt{\frac{SSE}{n}}
\]

Variables: `x̄`, `ȳ`, `x_q`, `Sxx`, `Sxy`, `Syy`, `n`, `β₁`, `β₀`, `ŷ`, `SSE`, `RMSE`.

`bio6-f-ml-foundations-and-methods-soft-margin-svm` — Soft-margin SVM

\[
L = \max(0, 1 - y f),\qquad M = \frac{2}{\|w\|}
\]

Variables: `L`, `y`, `f`, `M`, `w_norm`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `least-squares-fit-calculator` | `β₁`, `β₀`, `ŷ`, `SSE`, `RMSE` | `β₁ = S_xy/S_xx`; `β₀ = ȳ - β₁ x̄`; `ŷ = β₀ + β₁ x_q`; `SSE = S_yy - β₁² S_xx`; `RMSE = √(SSE/n)` |
| `soft-margin-svm-calculator` | `L`, `f`, `M`, `||w||` | `L = max(0, 1-yf)`; `M = 2/||w||` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-ml-foundations-and-methods-1` | Explanation | easy | taxonomy; no formula | HAND CALCULATION |
| `bio6-q-ml-foundations-and-methods-2` | Calculation | medium | OLS-least-squares | `least-squares-fit-calculator` |
| `bio6-q-ml-foundations-and-methods-3` | Calculation | hard | soft-margin-SVM | `soft-margin-svm-calculator` |
| `bio6-q-ml-foundations-and-methods-4` | Interpretation | medium | early-stopping-gap (training/validation) | HAND CALCULATION |

### General procedure

1. **Taxonomy / flowchart:** AI includes every programmed machine; ML additionally fits parameters to data; DL additionally learns the feature representation. Labels → supervised; no labels → unsupervised (clustering); reward after action → reinforcement learning. Raw images → CNN branch; hand-made features → classical (SVM/random forest/gradient boosting).
2. **OLS fit:** compute means, `S_xx = Σ(x_i - x̄)²`, `S_xy = Σ(x_i - x̄)(y_i - ȳ)`; `β₁ = S_xy/S_xx`, `β₀ = ȳ - β₁ x̄`. The line passes through `(x̄, ȳ)`, not through the first point. `RMSE = √(SSE/n)`; `R² = 1 - SSE/SST`.
3. **SVM:** functional margin `f = y(wᵀx + b)`; hinge `L = max(0, 1-yf)` (zero outside the band); margin lines `3x₁ - 2x₂ = ±1`; width `M = 2/||w||` (full width), half-margin `1/||w||`. Support vectors have `y_i f_i ≤ 1`; misclassified have `y_i f_i < 0`. Raising `C` penalises violations more, narrows the margin.
4. **Interpretation:** high training score + low new-data score = overfitting (dataset-specific noise), not optimiser failure, not too much data, not too few parameters.

### Worked-example walkthrough

- `bio6-e-ml-foundations-and-methods-1`: four-point screen fit; slope 1.05, intercept 0.11, RMSE 0.042. Maps to q-2.
- `bio6-e-ml-foundations-and-methods-2`: hinge loss and margin width worked numbers (`L=0.5` at `f=0.5`; `M = 2/1.414 ≈ 1.414`). Maps to q-3.
- `bio6-e-ml-foundations-and-methods-3`: taxonomy nesting and flowchart branch choices (SVM/random forest/gradient boosting for 9 hand-made features; 2D CNN for raw images). Maps to q-1 and q-4.

---

## 3.4 Topic 4 — `model-training-and-validation`

**Training, validation and why biology is hard for AI** (high). Train/validation/test split; k-fold cross-validation (5 folds + 1 held-out test block); underfit / good-fit / overfit; learning rate; early stopping; five reasons biology is hard for AI; ten deep-learning rules.

### Theory formula cards

`bio6-f-model-training-and-validation-training-loss` — Training loss

\[
L(\theta) = \frac{1}{N} \sum_{i=1}^{N} (y_i - f_\theta(x_i))^2 = \frac{SSE}{N},\qquad \theta_{t+1} = \theta_t - \eta \nabla L
\]

Variables: `L`, `SSE`, `N`, `θ_new`, `θ_old`, `η`, `∇L`.

`bio6-f-model-training-and-validation-cross-validation-error` — Cross-validation error

\[
\bar{E} = \frac{1}{K} \sum_{k=1}^{K} E_k\quad (K=5)
\]

Variables: `Ē`, `E_k`, `K`.

`bio6-f-model-training-and-validation-early-stopping-gap` — Early stopping / gap

\[
t^* = \arg\min_t L_{val}(t),\qquad Gap = L_{val} - L_{train}
\]

Variables: `gap`, `L_val`, `L_train`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `least-squares-fit-calculator` | `SSE`, `RMSE` | `SSE = S_yy - β₁² S_xx`; `RMSE = √(SSE/n)` |
| `training-loss-calculator` | `L`, `SSE`, `N`, `θ_new` | `L = SSE/N`; `θ_{t+1} = θ_t - η ∇L` |
| `early-stopping-gap-calculator` | gap, early-stopping epoch | `Gap = L_val - L_train` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-model-training-and-validation-1` | Calculation | easy | training-loss | `training-loss-calculator` |
| `bio6-q-model-training-and-validation-2` | Calculation | medium | cross-validation-error | HAND CALCULATION |
| `bio6-q-model-training-and-validation-3` | Interpretation | medium | early-stopping-gap | `early-stopping-gap-calculator` |
| `bio6-q-model-training-and-validation-4` | Derivation | hard | training-loss | `training-loss-calculator` |

### General procedure

1. **Training loss:** residuals `r_i = y_i - ŷ_i`; `SSE = Σ r_i²`; `L = SSE/N`; `RMSE = √L`. Training loss only proves the optimiser ran — it is not performance.
2. **Cross-validation:** split `N` training samples into `K=5` folds (here 300 → 60 per fold, 240 train per fold); `Ē = (1/5) Σ E_k`; fold standard deviation uses `K-1=4`. Lower mean CV error wins if the gap exceeds the fold spread.
3. **Early stopping:** stop at `min_t L_val(t)`. After that point, training loss keeps falling while validation loss rises — the gap `L_val - L_train` is the overfitting signal. Never train until training loss stops improving.
4. **Why biology is hard:** noisy data, few labels, expensive experiments, high dimensionality, physics constraints. A held-out test set from the same campaign cannot reveal cross-lab / distribution shift; that needs deployment-setting test data.

### Worked-example walkthrough

- `bio6-e-model-training-and-validation-1`: training loss `L = 1.22/3 ≈ 0.407`; gradient step `θ_new = 0.5 - 0.1(2) = 0.3`. Maps to q-1 and q-4.
- `bio6-e-model-training-and-validation-2`: five-fold CV means (6.59 vs 7.37), fold spread 0.37, RMSE `√6.59 = 2.57 °C` vs assay ±0.5 °C → model limits accuracy. Maps to q-2.
- `bio6-e-model-training-and-validation-3`: validation minimum at epoch 24; gap 6.5 growing to 18.8; RMS 3.95 vs 4.68 g/L; training loss falling while validation rises refutes "lower training loss = better". Maps to q-3.
- Gradient derivation example (q-4): `θ* = (x₁y₁ + x₂y₂)/(x₁² + x₂²) = 4.44`; learning rate too small → slow, too large → overshoot to 4.55 with loss 0.0083 vs minimum 0.0045.

---

## 3.5 Topic 5 — `neural-networks-for-biology`

**Neural network architectures for biological data** (high). MLP, CNN, RNN, graph convolutional network, autoencoder; each with input/hidden/output layers and a biological task (toxicity, microscopy, DNA binding, PPI graphs, sequence compression).

### Theory formula cards

`bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax` — MLP forward pass + softmax

\[
h^{(l)} = \sigma(W^{(l)} h^{(l-1)} + b^{(l)}),\qquad \hat{y} = \mathrm{softmax}(W^{(L)} h^{(L-1)} + b^{(L)})
\]

Variables: `z`, `w`, `x`, `b`, `a`, `p`, `s`, `t`.

`bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing` — 2-D convolution + weight sharing

\[
y_{i,j} = b + \sum_{k,l} w_{k,l} x_{i+k,j+l},\qquad N = K^2 + 1
\]

Variables: `y`, `b`, `w`, `x`, `N`, `K`.

`bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error` — Autoencoder reconstruction + compression

\[
L(\theta) = \frac{1}{N} \sum_{i=1}^{N} \|x_i - Decoder(Encoder(x_i))\|_2^2,\qquad \rho = \frac{n_{latent}}{n_{input}}
\]

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `attention-calculator` | attention weights, head output | scaled dot-product; `d_k = d_model/h`; softmax over keys |
| `mlp-forward-pass-calculator` | hidden activations, output scores, probabilities, parameter count | `z = W h + b`; ReLU; softmax; `N_l = n_{l-1} n_l + n_l` |
| `cnn-convolution-calculator` | filter response, parameter count, valid-output size | `y_{i,j} = b + Σ w x`; `N = K² + 1`; `H_out = H - K + 1` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-neural-networks-for-biology-1` | Calculation | easy | autoencoder-reconstruction-error | HAND CALCULATION |
| `bio6-q-neural-networks-for-biology-2` | Calculation | medium | MLP-forward-pass-softmax | `mlp-forward-pass-calculator` |
| `bio6-q-neural-networks-for-biology-3` | Interpretation | hard | CNN-convolution-weight-sharing | `cnn-convolution-calculator` |
| `bio6-q-neural-networks-for-biology-4` | Concept | medium | architecture selection | HAND CALCULATION |

### General procedure

1. **MLP forward pass:** layer by layer, `z = W h + b` then activation (ReLU clips negatives to 0); final layer softmax `ŷ_k = e^{z_k} / Σ_j e^{z_j}` (probabilities sum to 1). Parameter count per layer `N_l = n_{l-1} n_l + n_l` (weights + biases).
2. **CNN:** one filter response `y_{i,j} = b + Σ_{k,l} w_{k,l} x_{i+k,j+l}`; the same `K²` weights plus one bias are reused at every position, so `N = K² + 1` regardless of image size. Valid output `H_out = H - K + 1`. The CNN gives up position-specific information.
3. **Autoencoder:** reconstruction error `||x - x̂||₂²`; a substituted one-hot base costs 2 (two entries flip). Compression ratio `ρ = n_latent / n_input`; compression factor `c = 1/ρ`. Lossy: discarded entries cannot be recovered.
4. **Architecture choice:** MLP for tabular descriptors; CNN for images/microscopy; RNN for sequences; graph convolution for PPI; autoencoder for compression without labels.

### Worked-example walkthrough

- `bio6-e-neural-networks-for-biology-1`: MLP forward pass; hidden `(0, 3.5)`, scores `(2.0, 3.5)`, probabilities `(0.182, 0.818)`; 12 parameters. Maps to q-2.
- `bio6-e-neural-networks-for-biology-2`: CNN 3×3 vertical-edge filter on a 4×4 image; `y_{1,1} = -5.5`; 10 vs 26 parameters (2.6× fewer). Maps to q-3.
- `bio6-e-neural-networks-for-biology-3`: autoencoder one-hot D→E substitution costs 2; `ρ = 3/30 = 0.1`, factor 10; MSE per entry `2/30 = 0.067`. Maps to q-1.

---

## 3.6 Topic 6 — `protein-structure-prediction`

**From sequence to structure: AlphaFold and CASP** (high). Protein primer; codon table (64 codons, 3 STOP); CASP7–CASP14 median free-modelling accuracy on the GDT 0–100 scale; AlphaFold and AlphaFold2 step changes; PDB / AlphaFold DB; pLDDT and PAE.

### Theory formula cards

`bio6-f-protein-structure-prediction-gdt-score` — GDT score

\[
\mathrm{GDT} = \frac{1}{4}\sum_{d\in\{1,2,4,8\}}\left[\frac{1}{N}\sum_{i=1}^{N}\mathbb{1}\left(\lVert x^{model}_i - x^{exp}_i\rVert \le d\right)\right]\times 100
\]

Variables: `N`, `n_1`, `n_2`, `n_4`, `n_8`, `P_d`, `GDT`, `L`, `n`.

`bio6-f-protein-structure-prediction-sequence-and-conformation-space` — Sequence vs conformation space (Levinthal)

\[
N_{seq}(n) = 20^n,\qquad N_{conf}(n) \approx 3^n
\]

Variables: `N_seq`, `N_conf`, `t_search`, `t_step`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `structure-score-calculator` | GDT, `P_d`, `n`, `N_seq`, `N_conf`, `t_search` | `P_d = n_d/N × 100`; `GDT = (P_1+P_2+P_4+P_8)/4`; `n = (L-3)/3`; `N_seq = 20^n`; `N_conf = 3^n`; `t_search = N_conf t_step` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-protein-structure-prediction-1` | Calculation | easy | GDT-score | `structure-score-calculator` |
| `bio6-q-protein-structure-prediction-2` | Calculation | medium | sequence-and-conformation-space | `structure-score-calculator` |
| `bio6-q-protein-structure-prediction-3` | Explanation | medium | GDT + sequence-space | HAND CALCULATION |
| `bio6-q-protein-structure-prediction-4` | Interpretation | hard | GDT-score + pLDDT/PAE | `structure-score-calculator` (GDT part) |

### General procedure

1. **GDT:** superpose model on experiment; for each residue compute distance to its true position; tally into shells `d ∈ {1,2,4,8}` Å with `n_1 ≤ n_2 ≤ n_4 ≤ n_8 ≤ N`; `P_d = n_d/N × 100`; `GDT = (P_1+P_2+P_4+P_8)/4 = (n_1+n_2+n_4+n_8)/(4N) × 100`. Never add the four percentages (that gives an impossible >100 score). GDT is not RMSD.
2. **Benchmark placement:** CASP7–CASP12 flat band ≈ 30–41 GDT; AlphaFold ≈ 57 (CASP13); AlphaFold2 ≈ 87 (CASP14). Values are gridline reads, approximate.
3. **Sequence/conformation space:** `n = (L-3)/3` residues (one stop codon); `N_seq = 20^n` distinct proteins, `N_conf = 3^n` conformations of one protein; `t_search = 3^n t_step`. Levinthal: brute force outlasts the universe, so folding algorithms replaced enumeration.
4. **pLDDT vs PAE:** pLDDT is per-residue local confidence (>90, 70–90, 50–70, <50); PAE is a pairwise residue matrix (relative placement). A model can be locally confident and globally wrong in domain orientation (pale off-diagonal PAE → low GDT despite high pLDDT).
5. **What 87 GDT does not imply:** folding is not simple (space unchanged, only enumeration replaced by a learned map); physics is not obsolete (learned implicitly from data).

### Worked-example walkthrough

- `bio6-e-protein-structure-prediction-1`: ten residues, deviations 0.5–9.0 Å; `n_1=2, n_2=4, n_4=6, n_8=9`; `P = 20/40/60/90 %`; GDT = 52.5. Maps to q-1.
- `bio6-e-protein-structure-prediction-2`: benchmark band 34/41/34/30/30/41 → step to 57 → 87; ~13 points left to the 100 ceiling. Maps to q-3.
- `bio6-e-protein-structure-prediction-3`: Levinthal for a 303 nt chain → `n=100`, `3^100 ≈ 5.15×10^47` conformations, `1.6×10^31` years at 1 ns, `≈ 10^21` times the age of the universe. Maps to q-2.
- pLDDT/PAE example (q-4): 190/240 residues above pLDDT 70 (79.2 %), 20 below 50 (8.3 %); pale off-diagonal PAE → relative domain orientation uncertain; GDT capped at 50 if one 120-residue domain is misplaced; no cross-domain binder from this model.

---

## 3.7 Topic 7 — `transformers-and-attention`

**Transformers and the role of attention** (medium). Encoder–decoder stack; embedding plus positional encoding; multi-head attention / Add & Norm / feed-forward blocks; decoder cross-attention; why self-attention suits protein sequences.

### Theory formula cards

`bio6-f-transformers-and-attention-scaled-dot-product` — Scaled dot-product attention

\[
Attention(Q,K,V) = softmax(QKᵀ/√d_k)V
\]

Variables: `d_k`, `d_model`, `h`, `q`, `k`, `v`, `s`, `z`, `α`.

`bio6-f-transformers-and-attention-multi-head` — Multi-head attention

\[
MultiHead = Concat(head₁…head_h) W^O,\qquad d_k = d_{model}/h
\]

Variables: `d_k`, `d_model`, `h`.

`bio6-f-transformers-and-attention-positional-encoding` — Sinusoidal positional encoding

\[
PE(pos,2i)=sin(pos/10000^{(2i/d_{model})}),\quad PE(pos,2i+1)=cos(\dots)
\]

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `attention-calculator` | attention weights, head output | `d_k = d_model/h`; `s = qᵀ k`; `z = s/√d_k`; `α_j = e^{z_j}/Σ_l e^{z_l}`; output `= Σ_j α_j v_j` |
| `multi-head-attention-calculator` | `d_k`, `d_model`, `h` | `d_k = d_model/h` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-transformers-and-attention-1` | Calculation | easy | scaled-dot-product | `attention-calculator` |
| `bio6-q-transformers-and-attention-2` | Interpretation | medium | scaled-dot-product (causal mask) | `attention-calculator` (context) |
| `bio6-q-transformers-and-attention-3` | Explanation | medium | multi-head + positional-encoding | `multi-head-attention-calculator` (context) |
| `bio6-q-transformers-and-attention-4` | Derivation | hard | scaled-dot-product + multi-head | `attention-calculator` (context) |

### General procedure

1. **Scaled dot-product:** scores `s_{ij} = q_iᵀ k_j`; scale by `√d_k` so logits stay unit-scale (otherwise softmax saturates); softmax over the key axis so weights sum to 1 over keys for each query; output at position `i` is `Σ_j α_{ij} v_j`, a convex combination of values.
2. **Why `√d_k`:** with unit-variance entries, `Var(qᵀ k) = d_k`, so `Std = √d_k`; dividing restores unit variance. Without it, one key takes essentially all mass, the output collapses to one value, and `∂α_i/∂ℓ_j = α_i(δ_ij - α_j) → 0` so gradients die.
3. **Multi-head:** `d_k = d_model/h`; `h` heads of `d_k` concatenate to `d_model`; every head shares the same `√d_k`; heads are concatenated (not summed) then mixed by `W^O`. All heads see the same sequence; only projections differ.
4. **Causal vs encoder:** decoder sets future logits to `-∞` before softmax (weight exactly 0, looks only backward); encoder is unmasked (looks both ways). Encoder map → residue-residue contact map; decoder map → next-residue prediction.
5. **Positional encoding:** attention alone is permutation-equivariant, so a fixed sinusoidal vector is added element-wise to the embedding to restore order; even dims sine, odd dims cosine; not learned in the original paper.

### Worked-example walkthrough

- `bio6-e-transformers-and-attention-1`: `q=(1,1)`, `k_1=(2,0)`, `k_2=(0,1)`, values `(2,0),(0,4)`, `d_k=2`; scaled logits 1.414/0.707; weights `(0.670, 0.330)`; output `(1.34, 1.32)`. Without scaling: `(0.731, 0.269)`, output `(1.462, 1.076)` — more peaked, exactly what scaling prevents. Maps to q-1 and q-4.
- `bio6-e-transformers-and-attention-2`: `d_model=512`, `h=8` → `d_k=64`, divisor `√64=8`; toy head `q·k = 3` → scaled logit `3/√2 = 2.121`. Maps to q-4.
- `bio6-e-transformers-and-attention-3`: `d_model=4`, `pos=1` → PE = `(0.8415, 0.5403, 0.0100, 0.99995)`; low-index pairs move quickly, high-index barely move. Maps to q-3.
- Causal example (q-2): `n=250`, position 150; decoder weight on position 151 is exactly 0 (masked), encoder 0.06; decoder uses 151/250 = 0.604 of positions, encoder all 250.

---

## 3.8 Topic 8 — `diffusion-and-generative-models`

**Denoising diffusion and generative design** (medium). Forward noising from `N(0,1)` through `X_1 → … → X_5`; reverse generative step `X_T → … → X_0` that estimates and subtracts noise; RoseTTAFold self-conditioning; four conditioning regimes.

### Theory formula cards

`bio6-f-diffusion-and-generative-models-forward-diffusion` — Forward diffusion

\[
x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1-\bar{\alpha}_t}\,\varepsilon
\]

Variables: `x_t`, `x_0`, `alpha_bar`, `epsilon`.

`bio6-f-diffusion-and-generative-models-reverse-step` — Reverse step

\[
x_{t-1} = \frac{1}{\sqrt{\alpha_t}}\left(x_t - \frac{\beta_t}{\sqrt{1-\bar{\alpha}}}\,\varepsilon_\theta\right) + \sigma_t z
\]

Variables: `x_prev`, `x_t`, `alpha_t`, `beta_t`, `alpha_bar`, `s_ab`, `epsilon_pred`, `sigma_t`, `z`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `forward-diffusion-calculator` | `x_t`, `x_0`, `alpha_bar` | `x_t = √ᾱ_t x_0 + √(1-ᾱ_t) ε`; `x̂_0 = (x_t - √(1-ᾱ_t) ε_θ)/√ᾱ_t` |
| `reverse-diffusion-step-calculator` | `x_{t-1}` | `x_{t-1} = (1/√α_t)(x_t - β_t/√(1-ᾱ_t) ε_θ) + σ_t z` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-diffusion-and-generative-models-1` | Calculation | easy | forward-diffusion | `forward-diffusion-calculator` |
| `bio6-q-diffusion-and-generative-models-2` | Interpretation | medium | forward + reverse-step | forward + reverse calculator |
| `bio6-q-diffusion-and-generative-models-3` | Explanation | medium | forward + reverse-step | HAND CALCULATION |
| `bio6-q-diffusion-and-generative-models-4` | Calculation | hard | forward + reverse-step | forward + reverse calculator |

### General procedure

1. **Forward (noising):** fixed, untrained Gaussian schedule; `x_t = √ᾱ_t x_0 + √(1-ᾱ_t) ε` composes in one shot (all steps Gaussian). `ᾱ_t` is a product over `t` steps — exponentiate, don't add betas linearly.
2. **Crossover to noise-dominated:** `1-ᾱ_t > ᾱ_t` iff `ᾱ_t < 0.5`; solve `t > ln(0.5)/ln(1-β)`.
3. **Reverse (denoising):** start from `X_T ~ N(0,1)`; each step subtracts predicted noise weighted by `β_t/√(1-ᾱ_t)`, rescales by `1/√α_t`, then adds fresh draw `σ_t z`. The direction is `X_T → X_0`, never the reverse.
4. **Why predict noise, not `x_0`:** given `x_t`, `Var(x_0 | x_t) = (1-ᾱ_t)/ᾱ_t` blows up as `ᾱ_t → 0`; the noise target `ε` has unit variance at every level. Error enters reconstruction as `√((1-ᾱ_t)/ᾱ_t)(ε - ε_θ)`.
5. **Stochastic vs deterministic:** the fresh `σ_t z` term makes two runs from the same start differ; DDIM sets `z=0` and re-uses the model on a sub-sequence, reproducible at the cost of diversity.
6. **RFdiffusion:** forward tier untrained; reverse tier guided by RoseTTAFold at every step (not just a final filter); self-conditioning re-noises the `X_0` prediction and feeds it back. Four regimes besides unconditional: Symmetric Noise → symmetric oligomers; Binding Target → binders; Functional Motif → motif scaffolding; Symmetric Motif → symmetric scaffolding.

### Worked-example walkthrough

- `bio6-e-diffusion-and-generative-models-1`: `β=0.15`, `ᾱ_t = 0.85^t`; crossover at `t=5` (`ᾱ_5 = 0.4437 < 0.5`); signal weight 0.6661, noise weight 0.7459; `x_5 = 0.4264`; clean estimate 0.8641. Maps to q-1.
- `bio6-e-diffusion-and-generative-models-2`: conditional variance `(1-ᾱ_t)/ᾱ_t` = 0.25 at `ᾱ=0.80`, 4.00 at `ᾱ=0.20` (factor 16); noise target unit variance everywhere; error amplification `0.5×` vs `2.0×`. Maps to q-2.
- `bio6-e-diffusion-and-generative-models-3`: RFdiffusion pipeline and conditioning regimes; guidance every step; cost `O(n² d_model)`. Maps to q-3.
- Multi-step example (q-4): betas 0.15/0.25/0.35; `x_3 = 0.9498`; clean estimate 1.1783 (error +0.1783); reverse steps `x_2 = 0.7997`, `x_1 = 1.0597`; deterministic (`z=0`) gives `x_2 = 1.0363`, `x_1 = 0.9329`, gap 0.1267 from propagated fresh randomness.

---

## 3.9 Topic 9 — `de-novo-design-and-therapeutics`

**De novo protein design and its translation to therapeutics** (low). 2024 Chemistry Nobel; RFdiffusion / ProteinMPNN / AlphaFold2 closed loop; hybridoma 6 months vs Mimibinder 1 month; snakebite burden; venom binders; pMHC design and CAR-T; DTU industry projects. Zero exam-list coverage — learn the headline constants only.

### Theory formula cards

`bio6-f-de-novo-design-and-therapeutics-discovery-speedup` — Discovery speed-up

\[
S = \frac{t_{hybridoma}}{t_{mimibinder}}
\]

Variables: `S`, `t_hybridoma`, `t_mimibinder`.

`bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio` — Binder excess ratio

\[
R = \frac{n_{binder}}{n_{toxin}}
\]

Variables: `R`, `n_binder`, `n_toxin`.

`bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth` — A375 confluence growth

\[
A(t) = A_0 e^{(t/\tau)},\qquad t_{1/2} = \tau \ln 2
\]

Variables: `A(t)`, `A_0`, `τ`, `t_{1/2}`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| *(none)* | — | No calculator exists for this topic |

This is the **only topic with no calculator**. All four formulas are hand-worked or memorised. Every practice question on this topic is HAND CALCULATION.

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-de-novo-design-and-therapeutics-1` | Calculation | easy | discovery-speedup | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-2` | Calculation | medium | binder-excess-ratio | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-3` | Interpretation | hard | a375-confluence-growth | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-4` | Explanation | medium | pipeline + ethics | HAND CALCULATION |

### General procedure

1. **Speed-up:** convert both durations to the same unit (months → days → hours); `S = t_hybridoma / t_mimibinder`. Hours saved `= t_hybridoma - t_mimibinder`; fraction deleted `= 1 - t_mimibinder / t_hybridoma`. The saving comes from deleting animal immunization and hybridoma fusion, not faster screening.
2. **Binder excess:** ratio `n_binder : n_toxin` (1:10 and 1:5); survival percentages read at those ratios; the ratio is dimensionless.
3. **A375 growth:** normalised to 100 % at `t=0`; `A(t) = A_0 e^(t/τ)`; doubling time `τ ln 2`. Untreated ~375–420 %, CAR-T treated ~55–65 % — growth from baseline, not a fraction of untreated.
4. **Pipeline constants:** memorise 106,970 ligands / 126 HLA-I / 9-mer one-hot 180 features / quantum interferometer (θ₁–θ₄, nodes O2–O4) vs classical Gaussian/Bernoulli / TENT-VAE generator+discriminator / 1,000 peptides / NetMHCpan 4.2 in silico / top-20 ELISA (2 %).
5. **Ethics:** four tiles (AI-designed pathogens, data privacy, bias in medical AI, accessibility); accessibility measure — open-source pipeline + public quantum cloud with tiered academic pricing so fixed cost is shared.

### Worked-example walkthrough

- `bio6-e-de-novo-design-and-therapeutics-1`: hybridoma 8 months vs mimibinder 12 days → 20-fold speed-up, 5472 h saved, 95 % timeline deleted. Maps to q-1.
- `bio6-e-de-novo-design-and-therapeutics-2`: binder excess ratio 1:5 and 1:10 with survival 100/100/60/80 %; volume of stock; delivered concentrations; mass of binder for 12 kDa. Maps to q-2.
- `bio6-e-de-novo-design-and-therapeutics-3`: A375 confluence ~375–420 % untreated vs ~55–65 % CAR-T treated at 1:1 and 0.5:1 effector:target; growth constant and doubling time; e-folding time. Maps to q-3.
- Pipeline example (q-4): 106,970 ligands, 126 HLA class-I molecules, 9-mers one-hot 9×20=180 features, quantum interferometer vs Gaussian/Bernoulli baseline, TENT-VAE, 1,000 peptides → NetMHCpan 4.2 → top-20 to ELISA = 2 %; four ethics tiles; accessibility measure. Maps to q-4.

---

## 3.10 Topic 10 — `quantum-computing-ethics-and-outlook`

**Quantum computing, ethics and the future of bioengineering** (medium). Quantum platforms; hybrid quantum-classical TENT-VAE for MHC peptides; four ethical risks; dataset bias (E10); quantum half has zero exam-list coverage — ethics carries the marks.

### Theory formula cards

`bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability` — Circuit success probability + coherence window

\[
\varepsilon = 1 - f_2,\qquad P \approx (1-\varepsilon)^D \approx e^{-\varepsilon D},\qquad N_{gates} = T_{coherence}/T_{gate}
\]

Variables: `P`, `epsilon`, `D`, `f2`, `N_gates`, `T_coherence`, `T_gate`.

`bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` — Qubit state and measurement

\[
|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\qquad |\alpha|^2 + |\beta|^2 = 1,\qquad P(0) = |\alpha|^2
\]

Variables: `α`, `β`, `P(0)`, `P(1)`.

### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `circuit-success-probability-calculator` | `ε`, `P_circuit`, `D`, `f_2`, `T_gate`, `N_gates` | `ε = 1-f_2`; `P ≈ (1-ε)^D ≈ e^(-εD)`; `D = ln(1/P)/ε`; `N_gates = T_coherence/T_gate` |

### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|---|---|---|---|---|
| `bio6-q-quantum-computing-ethics-and-outlook-1` | Calculation | easy | qubit-state-and-measurement | HAND CALCULATION |
| `bio6-q-quantum-computing-ethics-and-outlook-2` | Calculation | medium | circuit-success-probability | `circuit-success-probability-calculator` |
| `bio6-q-quantum-computing-ethics-and-outlook-3` | Derivation | hard | circuit-success-probability | `circuit-success-probability-calculator` |
| `bio6-q-quantum-computing-ethics-and-outlook-4` | Explanation | medium | qubit-state-and-measurement + pipeline | HAND CALCULATION |

### General procedure

1. **Qubit measurement:** probabilities are squared magnitudes, never amplitudes; check `|α|² + |β|² = 1`; expected counts `= N_shots × P`; shots needed for `k` zeros `= k/P(0)`. One shot collapses to one classical bit because amplitudes interfere only before readout.
2. **Circuit success:** `ε = 1 - f_2` per two-qubit gate; independent gates → `P = (1-ε)^D = f_2^D ≈ e^(-εD)` (valid for small `εD`). Depth ceiling at success `P*`: `D = ln(1/P*)/ε`.
3. **Coherence window:** convert both times to seconds before dividing; `N_gates = T_coherence / T_gate` using the slowest gate. Compare the window against the required depth; gate error usually binds before coherence does.
4. **Platform choice:** choose by `ε` and the coherence window, not by qubit count (>1000 qubits ≠ usable depth). Only two-qubit errors enter the per-layer product; single-qubit fidelity is the wrong number.
5. **Ethics:** four risks (AI-designed pathogens, data privacy, bias in medical AI, accessibility). The quantum sampler shapes a probability distribution only — it measures no binding affinity; NetMHCpan 4.2 and ELISA are classical validation.

### Worked-example walkthrough

- `bio6-e-quantum-computing-ethics-and-outlook-1`: `|ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩` → `P(0)=0.75`, `P(1)=0.25`; over 1000 shots ≈750 zeros, 250 ones. Maps to q-1.
- `bio6-e-quantum-computing-ethics-and-outlook-2`: `f_2 = 99.9 %`, `T_coherence=500 μs`, `T_gate=10 ns` → `ε=10^-3`; `P_{10^4} ≈ e^(-10) ≈ 4.5×10^-5` (1 in 22,000); `N_gates = 5.0×10^4` per window. Maps to q-2 and q-3.
- `bio6-e-quantum-computing-ethics-and-outlook-3`: ethics tiles and pipeline constants (106,970 ligands, 126 HLA-I, 180 features, 1,000 peptides → NetMHCpan → top-20 ELISA = 2 %); the sampler measures no affinity. Maps to q-4.

---

# 4. Per-practice-question deep dives (all 39 questions)

Each entry gives: question type, difficulty, formula cards, linked calculator (or HAND CALCULATION), the generalized procedure, and the trap to avoid.

## 4.1 ai-in-biology-framing (4 questions)

**`bio6-q-ai-in-biology-framing-1`** — Calculation · easy · genome-information · `genome-information-calculator`
Procedure: Compute `I = L log₂|Σ|` bits for genome length L, then `S = I/8` bytes.
Trap: bits vs bytes (divide by 8).

**`bio6-q-ai-in-biology-framing-2`** — Interpretation · medium · genome-information · `genome-information-calculator`
Procedure: Entropy of non-uniform base distribution; compare entropy-coded size vs fixed 2-bit code size.
Trap: entropy is symmetric in base labels — "GC-rich is more complex" is false.

**`bio6-q-ai-in-biology-framing-3`** — Explanation · medium · genome-information · `genome-information-calculator` (context)
Procedure: Discovery vs engineering mode; objective before experiment defines engineering mode.
Trap: don't just say "AI is faster" — name the information-to-action bridge.

**`bio6-q-ai-in-biology-framing-4`** — Estimation · hard · sequence-space · HAND CALCULATION
Procedure: `log₁₀ N = L log₁₀ 20 ≈ 1.301 L`; compare to atoms in universe.
Trap: each residue adds 1.301 decades, so `20^140 ≈ 10^182`, not `10^140`.

---

## 4.2 omics-and-big-data (4 questions)

**`bio6-q-omics-and-big-data-1`** — Calculation · medium · Shannon-entropy · `genome-information-calculator`
Procedure: `H = -Σ p_i log₂ p_i` over four bases; uniform max = 2 bits/base.
Trap: never use log10; never drop the minus sign.

**`bio6-q-omics-and-big-data-2`** — Calculation · easy · standard-error-scaling · `standard-error-scaling-calculator`
Procedure: `SE = σ/√n`; halving SE requires `4×` samples.
Trap: noise reduction is linear (`8×` quieter → `8×` smaller SE), better than more replicates.

**`bio6-q-omics-and-big-data-3`** — Interpretation · hard · multiomics-factorisation · HAND CALCULATION
Procedure: Chain rule `p(V) p(P|V) p(M|P)`; marginalise hidden layers by summing.
Trap: product of marginals assumes independence — the error to catch.

**`bio6-q-omics-and-big-data-4`** — Explanation · medium · multiomics-factorisation + Shannon-entropy · HAND CALCULATION
Procedure: Heterogeneity/multimodality matter more than volume; complementary evidence multiplies likelihoods.
Trap: combining layers ≠ noise cancellation.

---

## 4.3 ml-foundations-and-methods (4 questions)

**`bio6-q-ml-foundations-and-methods-1`** — Explanation · easy · taxonomy; no formula · HAND CALCULATION
Procedure: AI ⊃ ML ⊃ DL nesting; supervised vs unsupervised vs RL.
Trap: don't say AI = ML.

**`bio6-q-ml-foundations-and-methods-2`** — Calculation · medium · OLS-least-squares · `least-squares-fit-calculator`
Procedure: `S_xx`, `S_xy`; `β₁ = S_xy/S_xx`; `β₀ = ȳ - β₁ x̄`.
Trap: line passes through `(x̄, ȳ)`, not the first point.

**`bio6-q-ml-foundations-and-methods-3`** — Calculation · hard · soft-margin-SVM · `soft-margin-svm-calculator`
Procedure: hinge `L = max(0, 1-yf)`; margin `M = 2/||w||`; support vectors `y_i f_i ≤ 1`.
Trap: misclassified points have `y_i f_i < 0`; hinge is zero outside the band.

**`bio6-q-ml-foundations-and-methods-4`** — Interpretation · medium · training/validation · HAND CALCULATION
Procedure: high training score + low new-data score = overfitting.
Trap: overfitting is dataset-specific noise, not optimiser failure.

---

## 4.4 model-training-and-validation (4 questions)

**`bio6-q-model-training-and-validation-1`** — Calculation · easy · training-loss · `training-loss-calculator`
Procedure: `L = SSE/N`; residuals `r_i = y_i - ŷ_i`.
Trap: training loss only proves optimiser ran; it is not performance.

**`bio6-q-model-training-and-validation-2`** — Calculation · medium · cross-validation-error · HAND CALCULATION
Procedure: `Ē = (1/5) Σ E_k`; fold std dev uses `K-1=4`.
Trap: test block stays outside the 5 folds; CV error ≠ final generalisation.

**`bio6-q-model-training-and-validation-3`** — Interpretation · medium · early-stopping-gap · `early-stopping-gap-calculator`
Procedure: stop at `min_t L_val(t)`; gap `L_val - L_train` is overfitting signal.
Trap: don't stop when training loss is minimal; stop when validation is minimal.

**`bio6-q-model-training-and-validation-4`** — Derivation · hard · training-loss · `training-loss-calculator`
Procedure: gradient descent `θ_{t+1} = θ_t - η ∇L`; set `∂L/∂θ = 0`.
Trap: eta too large → overshoot to higher loss plateau.

---

## 4.5 neural-networks-for-biology (3 questions)

**`bio6-q-neural-networks-for-biology-1`** — Calculation · easy · autoencoder-reconstruction-error · HAND CALCULATION
Procedure: reconstruction error `||x - x̂||₂²`; one-hot substitution costs 2.
Trap: autoencoder is lossy — discarded entries cannot be recovered.

**`bio6-q-neural-networks-for-biology-2`** — Calculation · medium · MLP-forward-pass-softmax · `mlp-forward-pass-calculator`
Procedure: `z = Wh + b`; ReLU; softmax `ŷ_k = e^{z_k}/Σ e^{z_j}`.
Trap: probabilities sum to 1; don't read raw scores as probabilities.

**`bio6-q-neural-networks-for-biology-3`** — Interpretation · hard · CNN-convolution-weight-sharing · `cnn-convolution-calculator`
Procedure: `y_{i,j} = b + Σ w x`; `N = K² + 1` independent of image size.
Trap: CNNs need spatial/grid structure, not flat tabular data.

**`bio6-q-neural-networks-for-biology-4`** — Concept · medium · architecture selection · HAND CALCULATION
Procedure: MLP for tabular; CNN for images; RNN for sequences; GCN for PPI.
Trap: match data type to architecture, not task name alone.

---

## 4.6 protein-structure-prediction (4 questions)

**`bio6-q-protein-structure-prediction-1`** — Calculation · easy · GDT-score · `structure-score-calculator`
Procedure: tally `n_d` per shell; `P_d = n_d/N × 100`; `GDT = (P_1+P_2+P_4+P_8)/4`.
Trap: never add the four percentages; GDT is not RMSD.

**`bio6-q-protein-structure-prediction-2`** — Calculation · medium · sequence-and-conformation-space · `structure-score-calculator`
Procedure: `n = (L-3)/3`; `N_seq = 20^n`; `N_conf = 3^n`; `t_search = 3^n t_step`.
Trap: `20^n` counts proteins, `3^n` counts conformations of one protein.

**`bio6-q-protein-structure-prediction-3`** — Explanation · medium · GDT + sequence-space · HAND CALCULATION
Procedure: CASP7–CASP12 flat ~30–41; AlphaFold ~57; AlphaFold2 ~87.
Trap: the jump was a step change at CASP13/14, not gradual.

**`bio6-q-protein-structure-prediction-4`** — Interpretation · hard · GDT-score + pLDDT/PAE · `structure-score-calculator` (GDT part)
Procedure: pLDDT per-residue vs PAE pairwise; pale off-diagonal PAE → uncertain domain orientation.
Trap: high pLDDT can coexist with globally wrong domain orientation.

---

## 4.7 transformers-and-attention (4 questions)

**`bio6-q-transformers-and-attention-1`** — Calculation · easy · scaled-dot-product · `attention-calculator`
Procedure: `s = qᵀ k`; `z = s/√d_k`; softmax over keys; output `Σ α v`.
Trap: softmax runs over keys, not values.

**`bio6-q-transformers-and-attention-2`** — Interpretation · medium · scaled-dot-product (causal mask) · `attention-calculator` (context)
Procedure: decoder sets future logits to `-∞`; encoder unmasked.
Trap: decoder looks backward only; encoder looks both ways.

**`bio6-q-transformers-and-attention-3`** — Explanation · medium · multi-head + positional-encoding · `multi-head-attention-calculator` (context)
Procedure: `d_k = d_model/h`; concatenate heads then `W^O`; sinusoidal PE added element-wise.
Trap: multi-head ≠ multiple independent models; PE adds order information.

**`bio6-q-transformers-and-attention-4`** — Derivation · hard · scaled-dot-product + multi-head · `attention-calculator` (context)
Procedure: `Var(qᵀ k) = d_k`; divide by `√d_k`; gradient dies without scaling.
Trap: without scaling, softmax saturates and gradients vanish.

---

## 4.8 diffusion-and-generative-models (4 questions)

**`bio6-q-diffusion-and-generative-models-1`** — Calculation · easy · forward-diffusion · `forward-diffusion-calculator`
Procedure: `x_t = √ᾱ_t x_0 + √(1-ᾱ_t) ε`; `ᾱ_t` is a product over steps.
Trap: don't add betas linearly; exponentiate the cumulative factor.

**`bio6-q-diffusion-and-generative-models-2`** — Interpretation · medium · forward + reverse-step · forward + reverse calculator
Procedure: reverse direction `X_T → X_0`; subtract predicted noise, rescale, add fresh randomness.
Trap: generative direction is noise → structure, not structure → noise.

**`bio6-q-diffusion-and-generative-models-3`** — Explanation · medium · forward + reverse-step · HAND CALCULATION
Procedure: RFdiffusion guided by RoseTTAFold at every step; four conditioning regimes.
Trap: RFdiffusion generates structures; AlphaFold predicts from sequence.

**`bio6-q-diffusion-and-generative-models-4`** — Calculation · hard · forward + reverse-step · forward + reverse calculator
Procedure: multi-step diffusion with betas; compare stochastic vs deterministic (`z=0`).
Trap: fresh `σ_t z` makes runs differ; DDIM sets `z=0`.

---

## 4.9 de-novo-design-and-therapeutics (4 questions)

**`bio6-q-de-novo-design-and-therapeutics-1`** — Calculation · easy · discovery-speedup · HAND CALCULATION
Procedure: `S = t_hybridoma / t_mimibinder`; hours saved `= t_hybridoma - t_mimibinder`.
Trap: 6× faster, 5 months saved — don't mix ratio with absolute saving.

**`bio6-q-de-novo-design-and-therapeutics-2`** — Calculation · medium · binder-excess-ratio · HAND CALCULATION
Procedure: `R = n_binder / n_toxin`; survival read at 1:10 and 1:5 ratios.
Trap: `1:10 toxin:binder` means 10 binders per toxin (R=10), not the reverse.

**`bio6-q-de-novo-design-and-therapeutics-3`** — Interpretation · hard · a375-confluence-growth · HAND CALCULATION
Procedure: `A(t) = A_0 e^(t/τ)`; doubling time `τ ln 2`; untreated ~375–420 %, CAR-T ~55–65 %.
Trap: confluence is normalised to 100 % at day 0; CAR-T reduces confluence (kills cells).

**`bio6-q-de-novo-design-and-therapeutics-4`** — Explanation · medium · pipeline + ethics · HAND CALCULATION
Procedure: RFdiffusion → ProteinMPNN → AlphaFold2 closed loop; 2024 Nobel; four ethics tiles.
Trap: de novo design ≠ AlphaFold prediction (generate vs predict).

---

## 4.10 quantum-computing-ethics-and-outlook (4 questions)

**`bio6-q-quantum-computing-ethics-and-outlook-1`** — Calculation · easy · qubit-state-and-measurement · HAND CALCULATION
Procedure: `P(0) = |α|²`, `P(1) = |β|²`; check `|α|² + |β|² = 1`.
Trap: amplitudes are not probabilities; measurement collapses to one bit.

**`bio6-q-quantum-computing-ethics-and-outlook-2`** — Calculation · medium · circuit-success-probability · `circuit-success-probability-calculator`
Procedure: `ε = 1 - f_2`; `P ≈ e^(-εD)`; `D = ln(1/P)/ε`.
Trap: exponential form valid only for small `εD`; otherwise use `(1-ε)^D`.

**`bio6-q-quantum-computing-ethics-and-outlook-3`** — Derivation · hard · circuit-success-probability · `circuit-success-probability-calculator`
Procedure: derive `P = (1-ε)^D ≈ e^(-εD)`; coherence window `N_gates = T_coherence/T_gate`.
Trap: platform choice by `ε` and coherence window, not qubit count.

**`bio6-q-quantum-computing-ethics-and-outlook-4`** — Explanation · medium · qubit-state-and-measurement + pipeline · HAND CALCULATION
Procedure: sampler shapes a probability distribution only; NetMHCpan 4.2 and ELISA are classical validation.
Trap: quantum measures no binding affinity.

---

# 5. Calculator coverage matrix

| Calculator id | Topic(s) covered | Formulas implemented | Variables solved | Best for |
|---|---|---|---|---|
| `genome-information-calculator` | ai-in-biology-framing, omics-and-big-data | `H=-Σ p_i log₂ p_i`; `I=NH`; `S=I/8` | `p_A,p_C,p_G,p_T,H,N,I,S` | Bits/base, genome information, storage bytes |
| `standard-error-scaling-calculator` | omics-and-big-data | `SE=σ/√n` | `SE,σ,n` | Precision vs replicates vs noise |
| `least-squares-fit-calculator` | ml-foundations-and-methods, model-training-and-validation | `β₁=S_xy/S_xx`; `β₀=ȳ-β₁ x̄`; `ŷ`; `SSE=S_yy-β₁² S_xx`; `RMSE=√(SSE/n)` | `x̄,ȳ,x_q,S_xx,S_xy,S_yy,n,β₁,β₀,ŷ,SSE,RMSE` | Fitting a screening line; prediction; fit error |
| `soft-margin-svm-calculator` | ml-foundations-and-methods | `L=max(0,1-yf)`; `M=2/||w||` | `L,y,f,M,||w||` | Hinge loss; margin width |
| `training-loss-calculator` | model-training-and-validation | `L=SSE/N`; `θ_{t+1}=θ_t-η∇L` | `L,SSE,N,θ_new,θ_old,η,∇L` | MSE; one gradient step |
| `early-stopping-gap-calculator` | model-training-and-validation | `Gap=L_val-L_train` | gap, stopping epoch | Overfitting signal; early stopping |
| `attention-calculator` | transformers-and-attention, neural-networks-for-biology | `d_k=d_model/h`; `s=qᵀ k`; `z=s/√d_k`; `α_j=e^{z_j}/Σ_l e^{z_l}`; output `=Σ_j α_j v_j` | `q·k₁,q·k₂,s,z,α,v,out,d_k,d_model,h` | Attention weights; head output; head width |
| `multi-head-attention-calculator` | transformers-and-attention | `d_k=d_model/h` | `d_k,d_model,h` | Per-head dimension; concatenation spans `d_model` |
| `mlp-forward-pass-calculator` | neural-networks-for-biology | `z=Wh+b`; ReLU; softmax; `N_l=n_{l-1}n_l+n_l` | activations, scores, probabilities, parameter count | MLP forward pass; parameter count |
| `cnn-convolution-calculator` | neural-networks-for-biology | `y_{i,j}=b+Σ w x`; `N=K²+1`; `H_out=H-K+1` | filter response; parameter count; output size | CNN response; weight-sharing parameter count |
| `structure-score-calculator` | protein-structure-prediction, ai-in-biology-framing | `P_d=n_d/N×100`; `GDT=(P_1+P_2+P_4+P_8)/4`; `n=(L-3)/3`; `N_seq=20^n`; `N_conf=3^n`; `t_search=N_conf t_step` | `N,n_1,n_2,n_4,n_8,P_d,GDT,L,n,N_seq,N_conf,t_step,t_search` | GDT score; Levinthal search time |
| `forward-diffusion-calculator` | diffusion-and-generative-models | `x_t=√ᾱ_t x_0+√(1-ᾱ_t) ε`; `x̂_0=(x_t-√(1-ᾱ_t) ε_θ)/√ᾱ_t` | `ᾱ_t,x_t,x̂_0,ε` | Corrupting a sample; clean estimate |
| `reverse-diffusion-step-calculator` | diffusion-and-generative-models | `x_{t-1}=(1/√α_t)(x_t-β_t/√(1-ᾱ_t) ε_θ)+σ_t z` | `x_{t-1}` | One denoising step |
| `circuit-success-probability-calculator` | quantum-computing-ethics-and-outlook | `ε=1-f_2`; `P≈(1-ε)^D≈e^(-εD)`; `D=ln(1/P)/ε`; `N_gates=T_coherence/T_gate` | `ε,f_2,P,D,T_coherence,T_gate,N_gates` | Error-free probability; coherence window |

### Topics with no calculator

`de-novo-design-and-therapeutics` — all four formulas (discovery speed-up, binder excess ratio, A375 growth) are hand-worked or memorised; no calculator exists. This is the only calculator-free topic.

---

# 6. Calculator gap analysis

**Finding:** BIO6 has no calculation-based exam items. Every exam question is recall (9), explanation (7), or comparison (2). Calculators exist for verification only — none is required to answer an exam question.

| Gap | Topic | Detail |
|---|---|---|
| No arithmetic needed | All topics | BIO6 exam has zero calculation items; calculators are optional verification |
| `genome-information-calculator` | ai-in-biology-framing | Only q-1 uses it; q-2 (sequence space `20^L`) has no calculator — trivial hand calc |
| `least-squares-fit-calculator` | ml-foundations, model-training | Shared across two topics; used for verification, not required |
| `attention-calculator` | neural-networks, transformers | Shared; computes softmax attention — exam asks conceptually |
| `forward-diffusion-calculator` / `reverse-diffusion-step-calculator` | diffusion | q-1, q-2 linked; q-3, q-4 hand calculation (conceptual) |
| `circuit-success-probability-calculator` | quantum-ethics | q-2 linked; exam item E10 is discussion, not calculation |
| No calculator | omics, de-novo-design | 8 questions with no linked calculator at all |

**No critical gaps:** since no exam item requires arithmetic, missing calculators don't cost marks. The only "gap" is pedagogical: students can't verify `20^L` sequence space or attention weights with a tool, but these are trivial or conceptual.

**Recommendation:** none required for exam prep. Calculators are nice-to-have for self-check, not exam-critical.

---

# 7. Worked problem workflows A–F

Since BIO6 has no calculations, these workflows are **reasoning workflows** — step-by-step routes for each question type.

## Workflow A — Recall item (E1, E2, E5, E6, E7, E11, E12, E13)

1. Read the question; identify the fact being asked (GDT band, database name, taxonomy relation, overfitting definition).
2. Match to Section 1.6 constants table.
3. State the memorised answer with units where applicable.
4. Eliminate distractors: any option that swaps two constants (e.g., 57 vs 87 GDT) is wrong.
5. Don't compute — nothing to calculate.

## Workflow B — Explanation item (E3, E4, E9, E14, E15, E16)

1. Identify the "why" being asked (why attention works, why split data, why big data matters).
2. Open the matching topic subsection in Section 3.
3. State the mechanism in 2–3 sentences (e.g., "self-attention connects any residue pair in one layer").
4. Add one concrete example (e.g., CASP14 GDT ~87; 5-fold CV + held-out test).
5. Don't compute — explanation only.

## Workflow C — Comparison item (E8, E11)

1. Name both taxonomies being compared (AI/ML/DL nesting; supervised/unsupervised/RL).
2. Create a 2-column comparison: what each includes, key example.
3. Highlight the distinguishing feature (nesting vs labels vs rewards).
4. Don't mix up the two comparisons — they are separate questions.

## Workflow D — Discussion item (E10)

1. State the problem: protein databases biased toward well-studied proteins.
2. Argue the harm: models underperform on rare/under-studied proteins.
3. Acknowledge the trade-off: more data for common proteins helps those cases.
4. Conclude: bias is the core problem; needs balanced sampling or transfer learning.
5. No single right answer — reasoned argument earns marks.

## Workflow E — Poll item (P01–P14)

1. Read the poll question; identify topic from keywords.
2. Match to Section 3 topic subsection.
3. For MC polls: eliminate options using Section 1.6 constants.
4. For open polls: give a concise 1–2 sentence answer.
5. Note: P03, P04, P14 results unavailable — treat as practice only.

## Workflow F — Topic identification (any question)

1. Scan for keywords: AlphaFold/CASP → structure prediction; omics → omics; supervised/unsupervised → ML foundations; overfitting → training/validation; CNN/RNN → neural networks; Transformer/attention → transformers; diffusion → generative; de novo/binder → design; quantum/ethics → ethics; genome size → AI framing.
2. Confirm topic tier (high/medium/low) from Section 1.4.
3. Apply the matching workflow (A–E).

---

# 8. Quick reference tables

## 8.1 CASP/GDT reference

| Milestone | GDT score | Significance |
|---|---|---|
| CASP7–CASP12 median | ~34–41 (flat) | No progress for 6 cycles |
| AlphaFold CASP13 | ~57 | First deep-learning breakthrough |
| AlphaFold2 CASP14 | ~87 | Near-experimental accuracy |

## 8.2 Constants to memorise

| Constant | Value | Topic |
|---|---|---|
| Human genome | 3×10⁹ bases | AI framing |
| Max DNA entropy | 2 bits/base | Omics |
| Codons | 64 total, 3 STOP | Structure prediction |
| AlphaFold DB | ~200M structures | Structure prediction |
| Cross-validation | 5 folds + 1 held-out | Training/validation |
| Hybridoma vs de novo | 6 months vs 1 month | De novo design |
| Snakebite envenomings | 1.8–2.7M/year | De novo design |

## 8.3 Topic tiers and exam items

| Tier | Topics | Items |
|---|---|---|
| High | Structure prediction, training/validation, ML foundations, omics, neural networks | E1, E3, E5, E6, E8, E9, E11, E12, E13, E14, P03–P12 |
| Medium | AI framing, transformers, quantum/ethics, diffusion | E10, E15, E16, P01, P02, P13, P14 |
| Low | De novo design | none |

## 8.4 Calculator → question map

| Calculator | Questions |
|---|---|
| `genome-information-calculator` | ai-framing q-1 |
| `least-squares-fit-calculator` | ml-foundations q-2; model-training q-1/q-4 |
| `soft-margin-svm-calculator` | ml-foundations q-3 |
| `training-loss-calculator` | model-training q-1/q-4 |
| `early-stopping-gap-calculator` | model-training q-3 |
| `attention-calculator` | transformers q-1; neural-networks (verification) |
| `multi-head-attention-calculator` | transformers q-3 (context) |
| `mlp-forward-pass-calculator` | neural-networks q-2 |
| `cnn-convolution-calculator` | neural-networks q-3 |
| `structure-score-calculator` | structure-prediction q-1/q-2/q-4 |
| `forward-diffusion-calculator` | diffusion q-1/q-4 |
| `reverse-diffusion-step-calculator` | diffusion q-2/q-4 |
| `circuit-success-probability-calculator` | quantum-ethics q-2/q-3 |

---

# 9. Exam-day checklist

### Before the exam

- [ ] Memorise Section 1.6 constants (GDT bands, AlphaFold numbers, genome size, codon count).
- [ ] Know the AI ⊃ ML ⊃ DL nesting (E8).
- [ ] Know supervised / unsupervised / RL distinction (E11).
- [ ] Know overfitting = train ↓ + val ↑ (E13).
- [ ] Know train/validation/test roles (E14).
- [ ] Know attention = softmax(QKᵀ/√dₖ)V, global context (E15).
- [ ] Know diffusion = noising forward, denoising reverse (E16).
- [ ] Know AlphaFold DB ~200M structures, PDB = experimental (E5).
- [ ] Know dataset bias problem (E10 discussion).
- [ ] Know `de-novo-design-and-therapeutics` has no calculator — all its questions are hand calculation or memorised constants.

### During the exam

- [ ] No calculation needed — every number is a memorised constant with units.
- [ ] For MC: eliminate options with swapped constants (GDT 57 vs 87).
- [ ] For explanation: state mechanism in 2–3 sentences + one example.
- [ ] For comparison (E8, E11): two-column comparison, don't mix taxonomies.
- [ ] For discussion (E10): argue both sides, conclude with the bias problem.
- [ ] Don't compute — nothing on the exam requires arithmetic.
- [ ] Polls: P03, P04, P14 results unavailable; treat as practice only.
- [ ] GDT = average of four shell percentages, never their sum.
- [ ] Entropy uses log₂ and the minus sign; max 2 bits/base.
- [ ] pLDDT is per-residue; PAE is pairwise.
- [ ] `√d_k` with `d_k = d_model/h`, never `√d_model`.

### After the exam

- [ ] Review any item where you confused two constants (GDT 57 vs 87).
- [ ] Check discussion item E10 was answered as an argument, not a fact.

---

# 10. Source manifest

All content below is traceable to `src/bio6/`. Nothing under `src/` was modified.

| Source file | What it provides |
|---|---|
| `module.json` | Module identity, overview, accent colours, priority notes, sources |
| `topics.json` | 10 topics with priority, formulaIds, calculatorIds, simIds, examIds, examListIds, polls |
| `source-items.json` | Exam list E1–E16 with verbatim question texts |
| `parts/exam.json` | 16 exam-list items (E1–E16) with verbatim questions |
| `parts/source-items.json` | Source items backing each exam question |
| `parts/formulas-ai-in-biology-framing.json` | Genome information and sequence-space formula cards |
| `parts/formulas-omics-and-big-data.json` | Shannon entropy, standard error, multiomics factorisation |
| `parts/formulas-ml-foundations-and-methods.json` | OLS least squares, soft-margin SVM |
| `parts/formulas-model-training-and-validation.json` | Training loss, cross-validation error, early-stopping gap |
| `parts/formulas-neural-networks-for-biology.json` | MLP forward pass, CNN convolution, autoencoder reconstruction |
| `parts/formulas-protein-structure-prediction.json` | GDT score, Levinthal sequence/conformation space |
| `parts/formulas-transformers-and-attention.json` | Scaled dot-product attention, multi-head attention, positional encoding |
| `parts/formulas-diffusion-and-generative-models.json` | Forward diffusion, reverse step |
| `parts/formulas-de-novo-design-and-therapeutics.json` | Discovery speed-up, binder excess ratio, A375 confluence growth |
| `parts/formulas-quantum-computing-ethics-and-outlook.json` | Circuit success probability, qubit state and measurement |
| `parts/practice-*.json` | 39 practice questions with type, difficulty, topic |
| `parts/examples-*.json` | Worked examples per topic |
| `parts/theory-*.json` | Theory pages per topic |
| `calculators/*.js` | Registered calculator apps (14 calculators) |
| `sims/*.js` | Simulations (overfitting-lab-sim, quantum-circuit-sim, a375-kinetics-sim, diffusion-denoising-sim) |

**Verification:** Calculator IDs, question IDs, topic IDs, and sim IDs in this document match `src/bio6/` exactly. No source file was modified to produce this document.

---

# 11. Traps that cost marks

| Trap | Why it's wrong |
|---|---|
| Adding GDT shell percentages instead of averaging | GDT = (P₁+P₂+P₄+P₈)/4, never the sum |
| Using `log₁₀` or dropping the minus sign in entropy | Entropy uses log₂ with the minus sign |
| Saying `AI = ML` or `ML = DL` | Nested sets: AI ⊃ ML ⊃ DL |
| Reading raw MLP scores as probabilities | Softmax normalises to sum 1 |
| Stopping when training loss flattens | Stop at min validation loss; training loss always falls |
| Confusing pLDDT with PAE | pLDDT per-residue; PAE pairwise |
| Treating `>1000` qubits as usable depth | Usable depth set by ε and coherence window |
| Calling `1:10 toxin:binder` one binder per ten toxins | It is ten binders per toxin (R=10) |
| Quoting poll results that never rendered | P03, P04, P14 unavailable — don't cite |
| Treating de-novo-design as calculator-verified | No calculator exists for that topic — hand calculation only |

---

# Appendix A — Complete formula master sheet

Every formula below is reproduced exactly as registered in `src/bio6/parts/formulas-*.json`, with LaTeX in `\[...\]` display math. This is the single place to verify a formula's exact form before memorising it. Variable meanings are given with each card; cards appear in source order.

## A.1 AI in biology framing — genome information & sequence space

`bio6-f-ai-in-biology-framing-genome-information` — Information content and storage size of a genome

\[
I = L \log_{2}|\Sigma|,\qquad S = \frac{I}{8}
\]

Variables: `L` genome length (bases), `|\Sigma|` alphabet size (4 DNA / 20 amino acids), `I` information content (bits), `S` storage size (bytes). Use when turning a genome length into bits, bytes or storage size. Uniform DNA gives `log₂4 = 2` bits/base; storage = `2L/8 = L/4` bytes.

`bio6-f-ai-in-biology-framing-sequence-space` — Combinatorial sequence space of a protein

\[
N = n^{L},\qquad \log_{10} N = L \log_{10} n \approx 1.301\,L
\]

Variables: `n` alphabet size (20 amino acids), `L` sequence length, `N` possible sequences. Each residue adds `log₁₀20 ≈ 1.301` decimal decades, so `20^140 ≈ 10^182`.

## A.2 Omics and big data — Shannon entropy, standard error, multiomics

`bio6-f-omics-and-big-data-shannon-entropy` — Shannon entropy per base and genome information content

\[
H = -\sum_{i\in\{A,C,G,T\}} p_i \log_b p_i,\qquad I = N\,H
\]

Variables: `H` entropy per base, `p_i` probability of base i, `b` logarithm base (2 → bits), `N` genome length, `I` total information content. Max entropy = `log₂4 = 2` bits/base (uniform). Never use log10; never drop the minus sign. Total storage bytes `= I/8`.

`bio6-f-omics-and-big-data-standard-error-scaling` — Standard error of the mean

\[
\mathrm{SE}(\bar{x}) = \frac{\sigma}{\sqrt{n}}
\]

Variables: `SE` standard error of the mean, `σ` standard deviation of one measurement, `n` number of independent samples. Halving SE requires `4×` samples; halving noise halves SE linearly (`8×` quieter → `8×` smaller SE).

`bio6-f-omics-and-big-data-multiomics-factorisation` — Chain-rule factorisation

\[
p(\mathrm{genes},\mathrm{proteins},\mathrm{metabolites}) = p(\mathrm{genes})\,p(\mathrm{proteins}\mid\mathrm{genes})\,p(\mathrm{metabolites}\mid\mathrm{proteins})
\]

Variables: marginal of genes, protein-layer given genes, metabolite-layer given proteins. The product of marginals `p(g)p(p)p(m)` assumes independence — that is the error to catch.

## A.3 ML foundations and methods — OLS least squares, soft-margin SVM

`bio6-f-ml-foundations-and-methods-ols-least-squares` — OLS least squares

\[
\beta_1 = \frac{S_{xy}}{S_{xx}},\qquad \beta_0 = \bar{y} - \beta_1 \bar{x},\qquad SSE = S_{yy} - \beta_1^2 S_{xx},\qquad RMSE = \sqrt{\frac{SSE}{n}}
\]

Variables: `x̄`, `ȳ`, `x_q`, `Sxx`, `Sxy`, `Syy`, `n`, `β₁`, `β₀`, `ŷ`, `SSE`, `RMSE`. The fit line passes through `(x̄, ȳ)`, not through the first data point. `R² = 1 - SSE/SST`.

`bio6-f-ml-foundations-and-methods-soft-margin-svm` — Soft-margin SVM

\[
L = \max(0, 1 - y f),\qquad M = \frac{2}{\|w\|}
\]

Variables: `L` hinge loss, `y` label (±1), `f` functional margin `y(wᵀx+b)`, `M` full margin width, `w_norm`. Support vectors satisfy `y_i f_i ≤ 1`; misclassified points have `y_i f_i < 0`. Raising `C` penalises violations more and narrows the margin.

## A.4 Model training and validation — training loss, CV error, early stopping

`bio6-f-model-training-and-validation-training-loss` — Training loss

\[
L(\theta) = \frac{1}{N} \sum_{i=1}^{N} (y_i - f_\theta(x_i))^2 = \frac{SSE}{N},\qquad \theta_{t+1} = \theta_t - \eta \nabla L
\]

Variables: `L`, `SSE`, `N`, `θ_new`, `θ_old`, `η`, `∇L`. Residuals `r_i = y_i - ŷ_i`; `SSE = Σ r_i²`; `RMSE = √L`. Training loss only proves the optimiser ran; it is not performance.

`bio6-f-model-training-and-validation-cross-validation-error` — Cross-validation error

\[
\bar{E} = \frac{1}{K} \sum_{k=1}^{K} E_k\quad (K=5)
\]

Variables: `Ē` mean CV error, `E_k` fold error, `K` folds (5 here, 4 degrees of freedom for fold spread). The held-out test block stays outside the 5 folds.

`bio6-f-model-training-and-validation-early-stopping-gap` — Early stopping / gap

\[
t^* = \arg\min_t L_{val}(t),\qquad Gap = L_{val} - L_{train}
\]

Variables: `gap`, `L_val`, `L_train`. Stop at `min_t L_val(t)`, not at minimal training loss; a growing gap is the overfitting signal.

## A.5 Neural networks for biology — MLP, CNN, autoencoder

`bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax` — MLP forward pass + softmax

\[
h^{(l)} = \sigma(W^{(l)} h^{(l-1)} + b^{(l)}),\qquad \hat{y} = \mathrm{softmax}(W^{(L)} h^{(L-1)} + b^{(L)})
\]

Variables: `z`, `w`, `x`, `b`, `a`, `p`, `s`, `t`. Softmax `ŷ_k = e^{z_k}/Σ_j e^{z_j}` gives probabilities summing to 1. Parameter count per layer `N_l = n_{l-1} n_l + n_l` (weights + biases). Never read raw scores as probabilities.

`bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing` — 2-D convolution + weight sharing

\[
y_{i,j} = b + \sum_{k,l} w_{k,l} x_{i+k,j+l},\qquad N = K^2 + 1
\]

Variables: `y` output, `b` bias, `w` filter weight, `x` input pixel, `N` parameters, `K` kernel size. The same `K²` weights plus one bias are reused at every position, so `N = K² + 1` regardless of image size. Valid output `H_out = H - K + 1`.

`bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error` — Autoencoder reconstruction + compression

\[
L(\theta) = \frac{1}{N} \sum_{i=1}^{N} \|x_i - Decoder(Encoder(x_i))\|_2^2,\qquad \rho = \frac{n_{latent}}{n_{input}}
\]

Variables: `L` reconstruction error, `x`, `x̂`, `Encoder`, `Decoder`, `ρ` compression ratio, `n_latent`, `n_input`. A substituted one-hot base costs 2 (two entries flip). Compression is lossy: discarded entries cannot be recovered.

## A.6 Protein structure prediction — GDT score, Levinthal search space

`bio6-f-protein-structure-prediction-gdt-score` — GDT (Global Distance Test) score

\[
\mathrm{GDT} = \frac{1}{4}\sum_{d\in\{1,2,4,8\}}\left[\frac{1}{N}\sum_{i=1}^{N}\mathbb{1}\left(\lVert \mathbf{x}^{\mathrm{model}}_i-\mathbf{x}^{\mathrm{exp}}_i\rVert \le d\right)\right]\times 100
\]

Variables: `GDT` score 0–100, `d` distance threshold (1, 2, 4, 8 Å), `N` scored residues, `x^model`, `x^exp`. Equivalently `GDT = (n_1+n_2+n_4+n_8)/(4N) × 100`. Never add the four shell percentages; GDT is not RMSD.

`bio6-f-protein-structure-prediction-sequence-and-conformation-space` — Sequence vs conformation space (Levinthal)

\[
N_{seq}(n) = 20^n,\qquad N_{conf}(n) \approx 3^n
\]

Variables: `N_seq` distinct proteins, `N_conf` conformations of one protein, `n` chain length = `(L-3)/3` residues (one stop codon), `t_step` time per conformation, `t_search = 3^n t_step`. 64 codons = 61 sense + 3 stop specify 20 amino acids.

## A.7 Transformers and attention — scaled dot-product, multi-head, positional encoding

`bio6-f-transformers-and-attention-scaled-dot-product` — Scaled dot-product attention

\[
Attention(Q,K,V) = softmax(QKᵀ/\sqrt{d_k})V
\]

Variables: `Q`, `K`, `V` matrices, `d_k` query/key dimension, `s = qᵀk` score, `z = s/√d_k` scaled logit, `α` softmax weight over keys. Softmax runs along the key axis (weights sum to 1 over keys for each query). Output at position i is `Σ_j α_{ij} v_j`, a convex combination of values. `Var(qᵀk) = d_k`, so scaling by `√d_k` keeps logits at unit scale; without it softmax saturates and gradients die.

`bio6-f-transformers-and-attention-multi-head` — Multi-head attention

\[
MultiHead = Concat(head₁…head_h) W^O,\qquad d_k = d_{model}/h
\]

Variables: `d_k` per-head dimension, `d_model` embedding width, `h` number of heads. All heads see the same sequence; only projections differ. Heads are concatenated (not summed) then mixed by `W^O`. `d_model` must be divisible by `h`.

`bio6-f-transformers-and-attention-positional-encoding` — Sinusoidal positional encoding

\[
PE(pos,2i)=\sin(pos/10000^{(2i/d_{model})}),\quad PE(pos,2i+1)=\cos(pos/10000^{(2i/d_{model})})
\]

Variables: `PE` positional vector, `pos` position index, `i` sinusoid pair index, `d_model` embedding width. Added element-wise to the embedding (not concatenated). Even dims sine, odd dims cosine; fixed, not learned. Attention alone is permutation-equivariant, so PE restores order information.

## A.8 Diffusion and generative models — forward noising, reverse denoising

`bio6-f-diffusion-and-generative-models-forward-diffusion` — Forward diffusion

\[
x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1-\bar{\alpha}_t}\,\varepsilon
\]

Variables: `x_t` noised sample, `x_0` clean sample, `alpha_bar` cumulative alpha product, `epsilon` standard normal noise. `ᾱ_t` composes multiplicatively across steps — exponentiate, never add betas linearly. Noise-dominated crossover when `ᾱ_t < 0.5`.

`bio6-f-diffusion-and-generative-models-reverse-step` — Reverse step

\[
x_{t-1} = \frac{1}{\sqrt{\alpha_t}}\left(x_t - \frac{\beta_t}{\sqrt{1-\bar{\alpha}}}\,\varepsilon_\theta\right) + \sigma_t z
\]

Variables: `x_prev`, `x_t`, `alpha_t`, `beta_t`, `alpha_bar`, `s_ab`, `epsilon_pred`, `sigma_t`, `z`. Direction is `X_T → X_0` (noise → structure), never the reverse. Fresh `σ_t z` makes runs differ; DDIM sets `z=0`.

## A.9 De novo design and therapeutics — hand calculation only (no calculator)

`bio6-f-de-novo-design-and-therapeutics-discovery-speedup` — Discovery speed-up

\[
S = \frac{t_{hybridoma}}{t_{mimibinder}}
\]

Variables: `S` speed-up, `t_hybridoma`, `t_mimibinder`. Hybridoma ≈ 6 months; mimibinder ≈ 1 month → S ≈ 6. Hours saved = `t_hybridoma - t_mimibinder`.

`bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio` — Binder excess ratio

\[
R = \frac{n_{binder}}{n_{toxin}}
\]

Variables: `R`, `n_binder`, `n_toxin`. `1:10 toxin:binder` means 10 binders per toxin (R=10).

`bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth` — A375 confluence growth

\[
A(t) = A_0 e^{(t/\tau)},\qquad t_{1/2} = \tau \ln 2
\]

Variables: `A(t)`, `A_0`, `τ`, `t_{1/2}`. Confluence normalised to 100% at t=0; untreated ≈ 375–420%, CAR-T treated ≈ 55–65%.

## A.10 Quantum computing, ethics and outlook — circuit success, qubit measurement

`bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability` — Circuit success probability + coherence window

\[
\varepsilon = 1 - f_2,\qquad P \approx (1-\varepsilon)^D \approx e^{-\varepsilon D},\qquad N_{gates} = T_{coherence}/T_{gate}
\]

Variables: `P` circuit success probability, `ε` two-qubit gate error rate, `D` depth, `f_2` two-qubit gate fidelity, `T_coherence`, `T_gate`. Exponential form valid for small `εD`; otherwise use `(1-ε)^D`. Usable depth set by `ε` and coherence window, not qubit count.

`bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` — Qubit state and measurement

\[
|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\qquad |\alpha|^2 + |\beta|^2 = 1,\qquad P(0) = |\alpha|^2
\]

Variables: `α`, `β` amplitudes, `P(0)`, `P(1)` probabilities. Amplitudes are not probabilities; measurement collapses to one classical bit; `P(0)+P(1)=1`.

---

# Appendix B — Formula → exam item traceability

| Formula card | Source file | Exam item(s) using it | Calculator |
|---|---|---|---|
| Genome information | `formulas-ai-in-biology-framing.json` | none (context only) | `genome-information-calculator` |
| Sequence space | `formulas-ai-in-biology-framing.json` | none (hand calc) | (none) |
| Shannon entropy + I=NH | `formulas-omics-and-big-data.json` | none (context only) | `genome-information-calculator` |
| Standard error scaling | `formulas-omics-and-big-data.json` | none (context only) | `standard-error-scaling-calculator` |
| Multiomics factorisation | `formulas-omics-and-big-data.json` | none (conceptual) | (none) |
| OLS least squares | `formulas-ml-foundations-and-methods.json` | none (context only) | `least-squares-fit-calculator` |
| Soft-margin SVM | `formulas-ml-foundations-and-methods.json` | none (context only) | `soft-margin-svm-calculator` |
| Training loss | `formulas-model-training-and-validation.json` | E13 (overfitting def.) | `training-loss-calculator` |
| Cross-validation error | `formulas-model-training-and-validation.json` | E14 (split rationale) | (hand calc) |
| Early-stopping gap | `formulas-model-training-and-validation.json` | E13/E14 | `early-stopping-gap-calculator` |
| MLP forward pass + softmax | `formulas-neural-networks-for-biology.json` | E12 (NN def.) | `mlp-forward-pass-calculator` |
| CNN convolution | `formulas-neural-networks-for-biology.json` | E7 (sequence pattern) | `cnn-convolution-calculator` |
| Autoencoder reconstruction | `formulas-neural-networks-for-biology.json` | none (context only) | (hand calc) |
| GDT score | `formulas-protein-structure-prediction.json` | E1, E5, E6 | `structure-score-calculator` |
| Levinthal sequence/conf space | `formulas-protein-structure-prediction.json` | E6 (folding challenge) | `structure-score-calculator` |
| Scaled dot-product attention | `formulas-transformers-and-attention.json` | E15 (attention role) | `attention-calculator` |
| Multi-head attention | `formulas-transformers-and-attention.json` | E15 | `multi-head-attention-calculator` |
| Positional encoding | `formulas-transformers-and-attention.json` | E15 | (context) |
| Forward diffusion | `formulas-diffusion-and-generative-models.json` | E16 (denoising) | `forward-diffusion-calculator` |
| Reverse diffusion step | `formulas-diffusion-and-generative-models.json` | E16 | `reverse-diffusion-step-calculator` |
| Discovery speed-up | `formulas-de-novo-design-and-therapeutics.json` | none (low topic) | (none — hand calc) |
| Binder excess ratio | `formulas-de-novo-design-and-therapeutics.json` | none (low topic) | (none — hand calc) |
| A375 confluence growth | `formulas-de-novo-design-and-therapeutics.json` | none (low topic) | (none — hand calc) |
| Circuit success probability | `formulas-quantum-computing-ethics-and-outlook.json` | E10 context | `circuit-success-probability-calculator` |
| Qubit state and measurement | `formulas-quantum-computing-ethics-and-outlook.json` | E10 context | (hand calc) |

**Key takeaway:** no exam item requires arithmetic; every number is a memorised constant with units. Calculators exist for self-check only.

---

# Appendix C — Question ID master index (all 39 practice questions)

Complete index of every `bio6-q-*-*-*` practice question registered in `src/bio6/parts/practice-*.json`, with type, difficulty, linked calculator (or HAND CALCULATION), and the topic tier from Section 1.4. IDs are shown as code spans to match source spelling exactly.

## C.1 ai-in-biology-framing (4 questions · High tier context)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-ai-in-biology-framing-1` | Calculation | easy | genome-information | `genome-information-calculator` |
| `bio6-q-ai-in-biology-framing-2` | Interpretation | medium | genome-information | `genome-information-calculator` |
| `bio6-q-ai-in-biology-framing-3` | Explanation | medium | genome-information | `genome-information-calculator` (context) |
| `bio6-q-ai-in-biology-framing-4` | Estimation | hard | sequence-space | HAND CALCULATION |

## C.2 omics-and-big-data (4 questions · High tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-omics-and-big-data-1` | Calculation | medium | Shannon-entropy | `genome-information-calculator` |
| `bio6-q-omics-and-big-data-2` | Calculation | easy | standard-error-scaling | `standard-error-scaling-calculator` |
| `bio6-q-omics-and-big-data-3` | Interpretation | hard | multiomics-factorisation | HAND CALCULATION |
| `bio6-q-omics-and-big-data-4` | Explanation | medium | multiomics + Shannon-entropy | HAND CALCULATION |

## C.3 ml-foundations-and-methods (4 questions · High tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-ml-foundations-and-methods-1` | Explanation | easy | taxonomy (no formula) | HAND CALCULATION |
| `bio6-q-ml-foundations-and-methods-2` | Calculation | medium | OLS-least-squares | `least-squares-fit-calculator` |
| `bio6-q-ml-foundations-and-methods-3` | Calculation | hard | soft-margin-SVM | `soft-margin-svm-calculator` |
| `bio6-q-ml-foundations-and-methods-4` | Interpretation | medium | training/validation | HAND CALCULATION |

## C.4 model-training-and-validation (4 questions · High tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-model-training-and-validation-1` | Calculation | easy | training-loss | `training-loss-calculator` |
| `bio6-q-model-training-and-validation-2` | Calculation | medium | cross-validation-error | HAND CALCULATION |
| `bio6-q-model-training-and-validation-3` | Interpretation | medium | early-stopping-gap | `early-stopping-gap-calculator` |
| `bio6-q-model-training-and-validation-4` | Derivation | hard | training-loss | `training-loss-calculator` |

## C.5 neural-networks-for-biology (3 questions · High tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-neural-networks-for-biology-1` | Calculation | easy | autoencoder-reconstruction-error | HAND CALCULATION |
| `bio6-q-neural-networks-for-biology-2` | Calculation | medium | MLP-forward-pass-softmax | `mlp-forward-pass-calculator` |
| `bio6-q-neural-networks-for-biology-3` | Interpretation | hard | CNN-convolution-weight-sharing | `cnn-convolution-calculator` |
| `bio6-q-neural-networks-for-biology-4` | Concept | medium | architecture selection | HAND CALCULATION |

## C.6 protein-structure-prediction (4 questions · High tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-protein-structure-prediction-1` | Calculation | easy | GDT-score | `structure-score-calculator` |
| `bio6-q-protein-structure-prediction-2` | Calculation | medium | sequence-and-conformation-space | `structure-score-calculator` |
| `bio6-q-protein-structure-prediction-3` | Explanation | medium | GDT + sequence-space | HAND CALCULATION |
| `bio6-q-protein-structure-prediction-4` | Interpretation | hard | GDT-score + pLDDT/PAE | `structure-score-calculator` (GDT part) |

## C.7 transformers-and-attention (4 questions · Medium tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-transformers-and-attention-1` | Calculation | easy | scaled-dot-product | `attention-calculator` |
| `bio6-q-transformers-and-attention-2` | Interpretation | medium | scaled-dot-product (causal mask) | `attention-calculator` (context) |
| `bio6-q-transformers-and-attention-3` | Explanation | medium | multi-head + positional-encoding | `multi-head-attention-calculator` (context) |
| `bio6-q-transformers-and-attention-4` | Derivation | hard | scaled-dot-product + multi-head | `attention-calculator` (context) |

## C.8 diffusion-and-generative-models (4 questions · Medium tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-diffusion-and-generative-models-1` | Calculation | easy | forward-diffusion | `forward-diffusion-calculator` |
| `bio6-q-diffusion-and-generative-models-2` | Interpretation | medium | forward + reverse-step | forward + reverse calculator |
| `bio6-q-diffusion-and-generative-models-3` | Explanation | medium | forward + reverse-step | HAND CALCULATION |
| `bio6-q-diffusion-and-generative-models-4` | Calculation | hard | forward + reverse-step | forward + reverse calculator |

## C.9 de-novo-design-and-therapeutics (4 questions · Low tier — no calculator exists)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-de-novo-design-and-therapeutics-1` | Calculation | easy | discovery-speedup | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-2` | Calculation | medium | binder-excess-ratio | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-3` | Interpretation | hard | a375-confluence-growth | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-4` | Explanation | medium | pipeline + ethics | HAND CALCULATION |

## C.10 quantum-computing-ethics-and-outlook (4 questions · Medium tier)

| Question ID | Type | Difficulty | Formula(s) | Calculator / HAND CALCULATION |
|---|---|---|---|---|
| `bio6-q-quantum-computing-ethics-and-outlook-1` | Calculation | easy | qubit-state-and-measurement | HAND CALCULATION |
| `bio6-q-quantum-computing-ethics-and-outlook-2` | Calculation | medium | circuit-success-probability | `circuit-success-probability-calculator` |
| `bio6-q-quantum-computing-ethics-and-outlook-3` | Derivation | hard | circuit-success-probability | `circuit-success-probability-calculator` |
| `bio6-q-quantum-computing-ethics-and-outlook-4` | Explanation | medium | qubit-state-and-measurement + pipeline | HAND CALCULATION |

## C.11 Question-count summary by topic

| Topic ID | Questions | Tier | Exam items | Calculator-linked questions |
|---|---|---|---|---|
| `ai-in-biology-framing` | 4 | context | none | 3 |
| `omics-and-big-data` | 4 | High | E2, E4 | 2 |
| `ml-foundations-and-methods` | 4 | High | E8, E9, E11, E12 | 2 |
| `model-training-and-validation` | 4 | High | E13, E14 | 2 |
| `neural-networks-for-biology` | 3 | High | E3, E7, E12 | 2 |
| `protein-structure-prediction` | 4 | High | E1, E5, E6 | 3 |
| `transformers-and-attention` | 4 | Medium | E15 | 1 |
| `diffusion-and-generative-models` | 4 | Medium | E16 | 2 |
| `de-novo-design-and-therapeutics` | 4 | Low | (none) | 0 |
| `quantum-computing-ethics-and-outlook` | 4 | Medium | E10 | 2 |
| **Total** | **39** | — | **16** | **16** |

**Reading the table:** 16 of the 39 practice questions are linked to a calculator; the remaining 23 are HAND CALCULATION or conceptual (no computation needed). `de-novo-design-and-therapeutics` is the only topic with zero calculator-linked questions — every one of its four questions is hand calculation.

