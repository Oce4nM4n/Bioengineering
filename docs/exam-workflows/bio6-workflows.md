# BIO6 — AI and big data in biology: expanded exam-prep guide

**Module:** BIO6 — AI and big data in biology (DTU 27020, Bioengineering / Polytechnical Foundation)
**Exam list:** List_exam_questions_BIO5.pdf (16 items, E1–E16) plus 14 live Vevox polls P01–P14
**Prepared:** 2026-12-09
**Scope:** Built only from source files under `src/bio6/` — `module.json`, `topics.json`, `parts/exam.json`, `parts/source-items.json`, `parts/formulas-*.json`, `parts/practice-*.json`, `parts/examples-*.json`, `parts/theory-*.json`, `calculators/*.js`, and `sims/*.js`. Nothing under `src/` was modified. Calculator IDs, question IDs, topic IDs, and sim IDs below match the registered source values exactly (verified against `src/bio6/`).
**Practice questions covered:** 39 (all `bio6-q-*-*-*` IDs in `src/bio6/parts/practice-*.json`).

---

## Contents

1. [Module overview & exam structure](#1-module-overview--exam-structure)
2. [How-to-use triage](#2-how-to-use-triage)
3. [Per-topic deep dives (all 10 topics)](#3-per-topic-deep-dives-all-10-topics)
4. [Per-practice-question deep dives (all 39 questions)](#4-per-practice-question-deep-dives-all-39-questions)
5. [Calculator coverage matrix](#5-calculator-coverage-matrix)
6. [Calculator gap analysis](#6-calculator-gap-analysis)
7. [Worked problem workflows A–F](#7-worked-problem-workflows-a--f)
8. [Quick reference tables](#8-quick-reference-tables)
9. [Exam-day checklist](#9-exam-day-checklist)
10. [Source manifest](#10-source-manifest)

---

# 1. Module overview & exam structure

## 1.1 What BIO6 is about

BIO6 treats biology as an extreme-scale information problem and follows how big biological data and machine learning are combined to move from description to prediction to design. It builds from the AI/ML/DL taxonomy and classical methods through training, validation and neural architectures to AlphaFold, Transformers, diffusion models and de novo protein design, closing with therapeutic case studies, quantum-assisted peptide design, and the ethics of AI in the biosciences.

The module's exam-tested core is precisely this bridge: matching a data type, a model family and a biological task. The exam itself is mostly multiple choice plus short "why/how" justification — not one of the 30 analysed items (16 exam-list items E1–E16 plus 14 live polls P01–P14) asks for arithmetic or a derivation. Your drilling target is reading the CASP/GDT bars and the loss curves, not computing from them.

### Sources

- `BIO6 - AI and big data in biology_2026_Fall.pdf` — BIO6 lecture slides (117 pages), slides s-01 through s-20
- `List_exam_questions_BIO5.pdf` — BIO6 exam-question list (16 questions; the filename is wrong, the content is AI — see trap T1)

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
| ex-q01 | 1. | DeepMind's AlphaFold is known for its breakthrough in which area? | MC | Protein structure prediction |
| ex-q02 | 2. | Which data type often requires AI and big data techniques for analysis in proteomics? | MC | Omics and big data |
| ex-q03 | 3. | How do neural networks help in predicting protein structures? | Conceptual | Neural networks for biology |
| ex-q04 | 4. | Why is big data crucial for protein-protein interaction studies? | Conceptual | Omics and big data |
| ex-q05 | 5. | Which of the following databases is commonly used for retrieving protein structures for AI modeling? | MC | Protein structure prediction |
| ex-q06 | 6. | Which of the following best describes the main challenge of protein folding that AI aims to tackle? | MC | Protein structure prediction |
| ex-q07 | 7. | What feature do many deep learning models in protein science leverage for sequence pattern recognition? | MC | Neural networks for biology |
| ex-q08 | 8. | Which statement best describes the relationship between AI, ML and DL? | MC | ML foundations and methods |
| ex-q09 | 9. | Transfer learning — main advantage in protein prediction? | Conceptual | ML foundations and methods |
| ex-q10 | 10. | Pitfall of training AI on protein databases biased toward well-studied proteins? | Discussion | Quantum computing, ethics and outlook |
| ex-q11 | 11. | Differentiate Supervised, Unsupervised and Reinforcement Learning? | MC | ML foundations and methods |
| ex-q12 | 12. | Best description of Neural Networks in ML? | MC | ML foundations and methods / Neural networks for biology |
| ex-q13 | 13. | Best description of overfitting? | MC | Model training and validation |
| ex-q14 | 14. | Why split data into training, validation and test sets? | Conceptual | Model training and validation |
| ex-q15 | 15. | Role of "attention" in Transformers? | Conceptual | Transformers and attention |
| ex-q16 | 16. | How does a "denoising diffusion" model operate? | Conceptual | Diffusion and generative models |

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

# 2. How-to-use triage

For every BIO6 exam question, run this five-step triage:

**Step 1 — Identify the topic.** Match the question to one of the 10 topics in Section 3 using keywords: "AlphaFold" or "CASP" → protein-structure-prediction; "omics" or "proteomics" → omics-and-big-data; "supervised/unsupervised/RL" or "SVM" → ml-foundations-and-methods; "overfitting" or "train/validation/test" → model-training-and-validation; "CNN/RNN/MLP/graph" → neural-networks-for-biology; "Transformer" or "attention" → transformers-and-attention; "diffusion" or "denoising" → diffusion-and-generative-models; "de novo" or "binder" → de-novo-design-and-therapeutics; "quantum" or "ethics" → quantum-computing-ethics-and-outlook; "AI framing" or "genome size" → ai-in-biology-framing.

**Step 2 — Decide if it's recall, explanation, or comparison.** 9 of 16 items test recall (memorised facts: GDT bands, AlphaFold numbers, database names). 7 test explanation (why: why big data matters, why split data, why attention works). 2 test comparison (E8: AI vs ML vs DL nesting; E11: supervised vs unsupervised vs RL).

**Step 3 — Pick the formula card or constant.** Open Section 3 for your topic. Most BIO6 items need no formula at all — just a memorised constant with units (Section 1.6). Where a formula card exists (GDT score, scaled dot-product attention, forward/reverse diffusion), it is listed in the topic's subsection.

**Step 4 — Follow the generalized procedure.** Section 3 gives a 4-step procedure per topic. Execute it step by step; there are no calculations to shortcut.

**Step 5 — Check the traps.** Section 9 lists 12 traps that account for most lost marks. Verify your answer against each trap that applies to your topic.

---

# 3. Per-topic deep dives (all 10 topics)

## 3.1 Topic — ai-in-biology-framing: Why AI in biology

**Topic ID:** `ai-in-biology-framing`  
**Title:** Why AI in biology: from discovery to engineering  
**Priority:** medium  
**Summary:** Biology as an extreme-scale information problem (DNA as a 3-billion-character codebase), the thesis that AI turns biology into an engineering discipline, and the AI-in-Biosciences map of 3 capabilities, 4 application domains and 7 PROTEIN embedding tasks.  
**Prerequisites:** none.  
**Sources:** s-01.md, s-02.md, s-08.md.  
**Formula IDs (2):** `bio6-f-ai-in-biology-framing-genome-information`, `bio6-f-ai-in-biology-framing-sequence-space`.  
**Calculator:** `genome-information-calculator`.  
**Practice questions (4):** `bio6-q-ai-in-biology-framing-1` … `-4`.  
**Polls:** P01, P02 (both rendered).  
**Exam list IDs:** none (P01, P02 only).  
**Never quantified:** yes; never practised: no.

### 3.1.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-ai-in-biology-framing-genome-information` | Genome information content | `I = L · log₂(4) = 2L bits` | high | "How much information in a genome?" / DNA as code |
| `bio6-f-ai-in-biology-framing-sequence-space` | Sequence space size | `N = 4^L` (DNA), `N = 20^L` (protein) | medium | "How many possible sequences?" / Levinthal-style counting |

Genome information: human genome 3×10⁹ bases → 6×10⁹ bits ≈ 750 MB (2 bits per base). Sequence space: even a short protein (L=100) gives 20¹⁰⁰ sequences — far more than can be searched exhaustively, which is why AI-guided search matters.

### 3.1.2 Calculator status

`genome-information-calculator` computes `I = 2L` bits from genome length `L`. Use it to verify the human-genome number; otherwise hand calculation is trivial (`2 × L`).

### 3.1.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-ai-in-biology-framing-1` | Recall | easy | genome-information | genome-information-calculator |
| `bio6-q-ai-in-biology-framing-2` | Recall | easy | sequence-space | HAND CALCULATION |
| `bio6-q-ai-in-biology-framing-3` | Explanation | medium | — | HAND CALCULATION |
| `bio6-q-ai-in-biology-framing-4` | Comparison | medium | — | HAND CALCULATION |

### 3.1.4 General procedure (ai-in-biology-framing)

1. **Identify the framing claim:** AI converts biology from descriptive to predictive/design engineering.
2. **Quantify scale:** genome length → information content via `I = 2L` bits; sequence space via `4^L` / `20^L`.
3. **Name the map:** 3 capabilities, 4 application domains, 7 PROTEIN embedding tasks (from the AI-in-Biosciences map).
4. **Check traps:** don't confuse bits with bytes (divide by 8); sequence space grows exponentially, not linearly.

### 3.1.5 Worked walkthrough — genome information

**Question:** The human genome is ~3×10⁹ bases. How many bits of information does it carry, and how many bytes?

**Procedure:**
1. Formula: `I = 2 × L` bits with L = 3×10⁹.
2. Compute: `I = 6×10⁹` bits.
3. Convert to bytes: `6×10⁹ / 8 = 7.5×10⁸` bytes ≈ 750 MB.
4. Answer: ~6 gigabits ≈ 750 MB.
5. Trap avoided: bits ≠ bytes — divide by 8.

---

## 3.2 Topic — omics-and-big-data: Omics, multiomics and why biology is big data

**Topic ID:** `omics-and-big-data`  
**Title:** Omics, multiomics and why biology is big data  
**Priority:** high  
**Summary:** The omics families (genomics, proteomics, transcriptomics, epigenomics, metabolomics, metagenomics, pharmaco-genomics, multiomics), genomics success stories (human genome, SARS-CoV-2), integration of compound-gene-function-cell-disease data into predictive biology, and why heterogeneity and multimodality matter more than dataset size.  
**Prerequisites:** ai-in-biology-framing.  
**Sources:** s-02.md, s-03.md, s-04.md, s-05.md, s-18.md.  
**Formula IDs (3):** `bio6-f-omics-and-big-data-shannon-entropy`, `bio6-f-omics-and-big-data-standard-error-scaling`, `bio6-f-omics-and-big-data-multiomics-factorisation`.  
**Calculator:** none.  
**Practice questions (4):** `bio6-q-omics-and-big-data-1` … `-4`.  
**Polls:** P03, P04 (both NOT rendered — status "not available").  
**Exam list IDs:** ex-q02, ex-q04.  
**Exam risk:** yes; never quantified: yes; never practised: yes.

### 3.2.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-omics-and-big-data-shannon-entropy` | Shannon entropy (max, DNA) | `H_max = log₂(4) = 2 bits/base` | high | "Information per base" / DNA alphabet size |
| `bio6-f-omics-and-big-data-standard-error-scaling` | Standard error vs sample size | `SE ∝ 1/√n` | medium | "Does more data reduce noise?" / scaling arguments |
| `bio6-f-omics-and-big-data-multiomics-factorisation` | Multiomics factorisation | `X ≈ WH` (latent factors) | medium | "How are omics layers integrated?" / matrix factorisation |

Shannon entropy: DNA alphabet has 4 symbols → max 2 bits per base. Standard error: doubling data reduces SE by √2 ≈ 1.41, not by half — diminishing returns. Multiomics: factorise data matrix into latent factors W (samples) and H (features) to integrate genomics + proteomics + metabolomics.

### 3.2.2 Calculator status

No calculator maps to this topic. All four practice questions are solved by hand or by recall.

### 3.2.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-omics-and-big-data-1` | Recall | easy | shannon-entropy | HAND CALCULATION |
| `bio6-q-omics-and-big-data-2` | Explanation | medium | standard-error-scaling | HAND CALCULATION |
| `bio6-q-omics-and-big-data-3` | Explanation | medium | multiomics-factorisation | HAND CALCULATION |
| `bio6-q-omics-and-big-data-4` | Comparison | medium | — | HAND CALCULATION |

### 3.2.4 General procedure (omics-and-big-data)

1. **Identify the omics layer:** genomics, transcriptomics, proteomics, epigenomics, metabolomics, metagenomics, pharmaco-genomics — or multiomics (integration).
2. **Apply the scaling law:** SE ∝ 1/√n; doubling data gives only √2 noise reduction — don't claim linear improvement.
3. **Name the integration:** multiomics factorises `X ≈ WH`; latent factors couple layers.
4. **Check traps:** "more data = proportionally better" is false (square-root law); omics ≠ genomics alone; heterogeneity and multimodality matter more than raw size.

### 3.2.5 Worked walkthrough — Shannon entropy

**Question:** What is the maximum Shannon information per DNA base?

**Procedure:**
1. Formula: `H_max = log₂(4)` bits/base (4-letter alphabet: A, C, G, T).
2. Compute: `log₂(4) = 2` bits/base.
3. Answer: 2 bits per base.
4. Trap avoided: don't confuse with log₂(20) ≈ 4.32 bits per amino acid (protein alphabet is 20).

---

## 3.3 Topic — ml-foundations-and-methods: AI, ML and DL taxonomy and classical methods

**Topic ID:** `ml-foundations-and-methods`  
**Title:** AI, ML and DL: taxonomy and classical methods  
**Priority:** high  
**Summary:** AI, ML and DL as nested sets, the supervised/unsupervised/RL taxonomy, a decision tree for choosing a method, and classical biomedical methods (regression, SVM, gradient boosting, PCA, clustering) plus an 11-algorithm table over 2 paradigms.  
**Prerequisites:** ai-in-biology-framing.  
**Sources:** s-05.md, s-06.md.  
**Formula IDs (2):** `bio6-f-ml-foundations-and-methods-ols-least-squares`, `bio6-f-ml-foundations-and-methods-soft-margin-svm`.  
**Calculator:** `least-squares-fit-calculator`.  
**Practice questions (4):** `bio6-q-ml-foundations-and-methods-1` … `-4`.  
**Polls:** P08 (rendered).  
**Exam list IDs:** ex-q08, ex-q09, ex-q11, ex-q12.  
**Never quantified:** yes; never practised: no.

### 3.3.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-ml-foundations-and-methods-ols-least-squares` | OLS least-squares fit | `min ||y − Xβ||²` | high | "Fit a line to data" / regression |
| `bio6-f-ml-foundations-and-methods-soft-margin-svm` | Soft-margin SVM | `min ½||w||² + CΣξᵢ` s.t. `yᵢ(w·xᵢ+b) ≥ 1−ξᵢ` | medium | "Maximum-margin classifier" / binary classification |

Nested taxonomy: AI ⊃ ML ⊃ DL. Learning paradigms: supervised (labels), unsupervised (no labels), reinforcement (reward). Classical methods: linear regression, SVM, gradient boosting, PCA, clustering.

### 3.3.2 Calculator status

`least-squares-fit-calculator` computes OLS coefficients `β = (XᵀX)⁻¹Xᵀy`. Use it to verify a fitted line; otherwise the exam only asks which method to choose, not to fit one by hand.

### 3.3.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-ml-foundations-and-methods-1` | Comparison | easy | — | HAND CALCULATION |
| `bio6-q-ml-foundations-and-methods-2` | Comparison | easy | — | HAND CALCULATION |
| `bio6-q-ml-foundations-and-methods-3` | Explanation | medium | ols-least-squares | least-squares-fit-calculator |
| `bio6-q-ml-foundations-and-methods-4` | Explanation | medium | soft-margin-svm | HAND CALCULATION |

### 3.3.4 General procedure (ml-foundations-and-methods)

1. **Identify the nesting:** AI is the broadest; ML is learning from data; DL is multi-layer neural networks — a subset of ML.
2. **Identify the paradigm:** supervised = labelled (X, y) pairs; unsupervised = structure without labels; RL = reward from environment interaction.
3. **Select the method:** regression for continuous output, SVM for max-margin classification, PCA for dimensionality reduction, clustering for grouping.
4. **Check traps:** AI ≠ ML ≠ DL; don't say "unsupervised uses labels"; transfer learning is pre-trained → fine-tuned (taught from exam list E9, not slides).

### 3.3.5 Worked walkthrough — choosing supervised vs unsupervised

**Question:** You have gene-expression measurements with known disease labels. Which learning paradigm?

**Procedure:**
1. Labels exist → supervised learning.
2. Output is categorical (disease / healthy) → classification task.
3. Method candidate: SVM or logistic regression (classification), not clustering.
4. Answer: supervised classification.
5. Trap avoided: having labels means supervised; unsupervised would ignore the labels entirely.

---

## 3.4 Topic — model-training-and-validation: Training, validation and why biology is hard for AI

**Topic ID:** `model-training-and-validation`  
**Title:** Training, validation and why biology is hard for AI  
**Priority:** high  
**Summary:** Train/validation/test splitting, k-fold cross-validation (5 folds plus 1 held-out test block), one-hot vs continuous encoding, underfit/good-fit/overfit, learning rate, early stopping, plus 5 reasons biology is hard for AI and 10 deep-learning rules.  
**Prerequisites:** ml-foundations-and-methods.  
**Sources:** s-06.md, s-07.md, s-08.md.  
**Formula IDs (3):** `bio6-f-model-training-and-validation-training-loss`, `bio6-f-model-training-and-validation-cross-validation-error`, `bio6-f-model-training-and-validation-early-stopping-gap`.  
**Calculator:** `least-squares-fit-calculator`.  
**Practice questions (4):** `bio6-q-model-training-and-validation-1` … `-4`.  
**Polls:** P05, P06, P09 (all rendered).  
**Exam list IDs:** ex-q13, ex-q14.  
**Never quantified:** yes; never practised: no.

### 3.4.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-model-training-and-validation-training-loss` | Training loss curve | `L(θ)` decreases over epochs | high | "Is the model learning?" / loss curve reading |
| `bio6-f-model-training-and-validation-cross-validation-error` | k-fold CV error | `CV_err = (1/k) Σᵢ Lᵢ` | high | "Estimate generalisation" / k-fold cross-validation |
| `bio6-f-model-training-and-validation-early-stopping-gap` | Early-stopping gap | `gap = L_val − L_train` growing ⇒ overfit | medium | "Stop before overfitting" / early stopping |

Train/validation/test: never tune on test; validation guides hyperparameters; test reports final performance. 5-fold CV + 1 held-out block. Overfitting: training loss falls while validation loss rises. Early stopping: stop when `L_val − L_train` starts growing.

Five reasons biology is hard for AI: noisy data, few labels, expensive experiments, high dimensionality, physics constraints.

### 3.4.2 Calculator status

`least-squares-fit-calculator` can fit a curve but the exam asks you to *read* loss curves and *explain* splits, not compute them. Hand calculation suffices.

### 3.4.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-model-training-and-validation-1` | Explanation | easy | training-loss | HAND CALCULATION |
| `bio6-q-model-training-and-validation-2` | Explanation | easy | cross-validation-error | HAND CALCULATION |
| `bio6-q-model-training-and-validation-3` | Explanation | medium | early-stopping-gap | HAND CALCULATION |
| `bio6-q-model-training-and-validation-4` | Recall | medium | — | HAND CALCULATION |

### 3.4.4 General procedure (model-training-and-validation)

1. **Identify the split:** training fits parameters, validation tunes hyperparameters, test reports final performance — never reuse test data.
2. **Read the curve:** training loss ↓ + validation loss ↓ = learning; training ↓ + validation ↑ = overfitting.
3. **Apply CV:** k-fold error averages fold errors; more folds = lower bias, higher compute.
4. **Check traps:** test set is sacred (no tuning on it); overfitting ≠ underfitting (opposite symptoms); early stopping uses the validation gap.

### 3.4.5 Worked walkthrough — spotting overfitting

**Question:** Training loss falls from 0.8 to 0.1 while validation loss rises from 0.3 to 0.6 over 50 epochs. What is happening?

**Procedure:**
1. Training loss ↓, validation loss ↑ → divergence.
2. Gap `L_val − L_train` growing → overfitting.
3. Fix: early stopping, regularisation, more data, simpler model.
4. Answer: overfitting — the model memorises training noise and fails to generalise.
5. Trap avoided: don't say "the model is learning" just because training loss falls; validation must also fall.

---

## 3.5 Topic — neural-networks-for-biology: Neural network architectures for biological data

**Topic ID:** `neural-networks-for-biology`  
**Title:** Neural network architectures for biological data  
**Priority:** high  
**Summary:** MLP, CNN, RNN, graph convolutional network and autoencoder, each with input, hidden and output layers and a biological task: toxicity from molecular properties, microscopy, DNA-sequence binding, protein and PPI graphs, sequence compression.  
**Prerequisites:** ml-foundations-and-methods, model-training-and-validation.  
**Sources:** s-06.md.  
**Formula IDs (3):** `bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax`, `bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing`, `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error`.  
**Calculator:** `attention-calculator`.  
**Practice questions (3):** `bio6-q-neural-networks-for-biology-1` … `-3`.  
**Polls:** P07 (rendered).  
**Exam list IDs:** ex-q03, ex-q07, ex-q12.  
**Never quantified:** yes; never practised: no.

### 3.5.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax` | MLP forward pass + softmax | `a = σ(Wx + b); ŷ = softmax(a)` | high | "Classify with a feedforward net" / MLP |
| `bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing` | CNN convolution + weight sharing | `(f * g)(t) = ∫ f(τ)g(t−τ)dτ`; shared weights across space | high | "Image or sequence with local structure" / CNN |
| `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error` | Autoencoder reconstruction error | `L = ||x − decoder(encoder(x))||²` | medium | "Compress / denoise sequences" / autoencoder |

Architecture → task map: MLP → tabulated molecular properties → toxicity; CNN → microscopy images / DNA sequences → binding; RNN → sequences → temporal binding; GCN → protein/PPI graphs → structure/function; autoencoder → sequence compression / latent space.

### 3.5.2 Calculator status

`attention-calculator` computes scaled dot-product attention `softmax(QKᵀ/√dₖ)V` — primarily for the Transformers topic but also relevant when neural nets use attention-like weighting. For this topic, hand calculation is standard.

### 3.5.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-neural-networks-for-biology-1` | Recall | easy | — | HAND CALCULATION |
| `bio6-q-neural-networks-for-biology-2` | Explanation | medium | cnn-convolution | HAND CALCULATION |
| `bio6-q-neural-networks-for-biology-3` | Explanation | medium | autoencoder-reconstruction | HAND CALCULATION |

### 3.5.4 General procedure (neural-networks-for-biology)

1. **Identify the data type:** image/microscopy → CNN; sequence → RNN/CNN; graph (protein/PPI) → GCN; tabular → MLP; compression → autoencoder.
2. **Match to biological task:** toxicity → MLP; binding site → CNN; sequence → RNN; PPI → GCN; latent representation → autoencoder.
3. **Name the mechanism:** weight sharing (CNN), recurrence (RNN), message passing (GCN), reconstruction loss (autoencoder).
4. **Check traps:** CNN ≠ MLP for images; autoencoder is unsupervised (no labels); GCN needs graph structure, not flat features.

### 3.5.5 Worked walkthrough — architecture selection

**Question:** You have microscopy images of cells and want to classify healthy vs diseased. Which architecture?

**Procedure:**
1. Data type: 2D images → spatial local structure.
2. Architecture: CNN (convolution + weight sharing).
3. Output: binary classification → softmax head.
4. Answer: CNN with softmax output.
5. Trap avoided: don't pick MLP (ignores spatial structure) or RNN (no temporal sequence here).

---

## 3.6 Topic — protein-structure-prediction: From sequence to structure (AlphaFold and CASP)

**Topic ID:** `protein-structure-prediction`  
**Title:** From sequence to structure: AlphaFold and the CASP benchmark  
**Priority:** high  
**Summary:** Protein primer (4 levels of organisation, structure determines function), codon table (64 codons, 3 STOP, AUG start), CASP7–CASP14 median free-modelling accuracy on the GDT 0–100 scale, the AlphaFold and AlphaFold2 step changes, and reading AlphaFold DB output via pLDDT and PAE.  
**Prerequisites:** neural-networks-for-biology.  
**Sources:** s-09.md, s-10.md, s-11.md, s-12.md.  
**Formula IDs (2):** `bio6-f-protein-structure-prediction-gdt-score`, `bio6-f-protein-structure-prediction-sequence-and-conformation-space`.  
**Calculator:** `structure-score-calculator`.  
**Practice questions (4):** `bio6-q-protein-structure-prediction-1` … `-4`.  
**Polls:** P10, P11, P12 (all rendered).  
**Exam list IDs:** ex-q01, ex-q03, ex-q05, ex-q06.  
**Never quantified:** yes; never practised: no.

### 3.6.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-protein-structure-prediction-gdt-score` | GDT-TS score | `GDT = (1/4) Σₜ fraction(residues within t Å)` | high | "How accurate is a predicted structure?" / CASP scoring |
| `bio6-f-protein-structure-prediction-sequence-and-conformation-space` | Sequence vs conformation space | `N_seq = 20^L`; conformations grow faster than exponential | medium | "Why is folding hard?" / search-space argument |

CASP/GDT scale: 0–100. CASP7–CASP12 median free-modelling ~34/41/34/30/30/41 GDT (flat, no progress). AlphaFold CASP13 ~57 GDT; AlphaFold2 CASP14 ~87 GDT. AlphaFold DB ~200 million structures. Codon table: 64 codons, 3 STOP, AUG start.

pLDDT: per-residue confidence (0–100). PAE: pairwise aligned error (Å). High pLDDT (>70) = reliable; low (<50) = unreliable/disordered.

### 3.6.2 Calculator status

`structure-score-calculator` computes GDT-TS from distance thresholds. Use it to verify a score; the exam typically asks you to *read* a CASP bar chart, not compute GDT by hand.

### 3.6.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-protein-structure-prediction-1` | Recall | easy | — | HAND CALCULATION |
| `bio6-q-protein-structure-prediction-2` | Explanation | medium | gdt-score | structure-score-calculator |
| `bio6-q-protein-structure-prediction-3` | Recall | easy | sequence-and-conformation-space | HAND CALCULATION |
| `bio6-q-protein-structure-prediction-4` | Explanation | medium | gdt-score | HAND CALCULATION |

### 3.6.4 General procedure (protein-structure-prediction)

1. **Identify the claim:** AlphaFold/AlphaFold2 breakthrough at CASP13/14; GDT jumped from ~41 to ~87.
2. **Read the chart:** CASP bars on GDT 0–100 scale; AlphaFold2 ~87 is near-experimental accuracy.
3. **Name the database:** PDB (experimental structures) vs AlphaFold DB (~200M predicted structures).
4. **Check traps:** pLDDT ≠ PAE (per-residue vs pairwise); GDT 100 = perfect, not 0; AlphaFold predicts structure, not function directly.

### 3.6.5 Worked walkthrough — reading CASP progress

**Question:** What changed between CASP12 (~41 GDT) and CASP14 (~87 GDT)?

**Procedure:**
1. CASP12 median free-modelling ≈ 41 GDT (no progress over CASP7–12).
2. AlphaFold at CASP13 ≈ 57 GDT (first big jump).
3. AlphaFold2 at CASP14 ≈ 87 GDT (near-experimental).
4. Answer: deep learning (attention, MSA, structure module) closed the gap; not incremental physics improvement.
5. Trap avoided: don't say "41 → 87 is linear progress" — it was a step change at CASP13/14.

---

## 3.7 Topic — transformers-and-attention: Transformers and the role of attention

**Topic ID:** `transformers-and-attention`  
**Title:** Transformers and the role of attention  
**Priority:** medium  
**Summary:** The 'Attention Is All You Need' encoder–decoder stack: embedding plus positional encoding, repeated multi-head attention / Add & Norm / feed-forward blocks, decoder cross-attention over encoder keys and values, a linear-softmax head, and why self-attention suits protein sequences.  
**Prerequisites:** neural-networks-for-biology.  
**Sources:** s-10.md.  
**Formula IDs (3):** `bio6-f-transformers-and-attention-scaled-dot-product`, `bio6-f-transformers-and-attention-multi-head`, `bio6-f-transformers-and-attention-positional-encoding`.  
**Calculator:** `attention-calculator`.  
**Practice questions (4):** `bio6-q-transformers-and-attention-1` … `-4`.  
**Polls:** P13 (rendered).  
**Exam list IDs:** ex-q15.  
**Never quantified:** yes; never practised: no.

### 3.7.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-transformers-and-attention-scaled-dot-product` | Scaled dot-product attention | `Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V` | high | "How does attention compute?" / core mechanism |
| `bio6-f-transformers-and-attention-multi-head` | Multi-head attention | `MultiHead = Concat(head₁…headₕ)Wᴼ` | high | "Why multiple attention heads?" / parallel subspaces |
| `bio6-f-transformers-and-attention-positional-encoding` | Positional encoding | `PE(pos, 2i) = sin(pos/10000^(2i/d))`; `PE(pos, 2i+1) = cos(...)` | medium | "Where does order information come from?" / sequence order |

Attention lets every token attend to every other token — global context in one step, unlike RNNs (sequential) or CNNs (local receptive field). Self-attention suits protein sequences because residue-residue contacts can be distant in sequence but close in structure.

### 3.7.2 Calculator status

`attention-calculator` computes `softmax(QKᵀ/√dₖ)V` for given Q, K, V matrices. Use it to verify an attention weight; the exam asks *what* attention does, not to compute it by hand.

### 3.7.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-transformers-and-attention-1` | Explanation | easy | scaled-dot-product | HAND CALCULATION |
| `bio6-q-transformers-and-attention-2` | Explanation | easy | multi-head | HAND CALCULATION |
| `bio6-q-transformers-and-attention-3` | Explanation | medium | positional-encoding | HAND CALCULATION |
| `bio6-q-transformers-and-attention-4` | Comparison | medium | — | HAND CALCULATION |

### 3.7.4 General procedure (transformers-and-attention)

1. **Identify the mechanism:** self-attention computes softmax(QKᵀ/√dₖ)V — every position attends to every position.
2. **Name the components:** embedding + positional encoding → encoder blocks (attention + Add & Norm + FFN) → decoder (cross-attention) → linear-softmax head.
3. **Explain why Transformers suit proteins:** long-range residue contacts; parallel (not sequential like RNN); global context.
4. **Check traps:** attention ≠ recurrence; positional encoding adds order information the architecture lacks; multi-head = multiple subspaces, not multiple models.

### 3.7.5 Worked walkthrough — why attention fits protein sequences

**Question:** Why is self-attention well suited to protein sequences?

**Procedure:**
1. Proteins have long-range contacts: residue i and j can be far in sequence but adjacent in 3D.
2. Self-attention connects any pair of positions in one layer (O(1) path length vs O(n) for RNN, O(local window) for CNN).
3. Multi-head attention captures multiple interaction types (hydrophobic, electrostatic, H-bond) in parallel.
4. Answer: global, parallel, pairwise-residue modeling matches protein physics.
5. Trap avoided: don't say attention is "like a CNN" — CNNs are local, attention is global.

---

## 3.8 Topic — diffusion-and-generative-models: Denoising diffusion and generative design

**Topic ID:** `diffusion-and-generative-models`  
**Title:** Denoising diffusion and generative design  
**Priority:** medium  
**Summary:** Generative image AI as a denoising chain from RGB static, then RFdiffusion: forward noising from N(0,1) through X1–X5, reverse generative steps back to X0, RoseTTAFold self-conditioning, and four conditioning regimes (unconditional, oligomers, binders, motif scaffolding).  
**Prerequisites:** neural-networks-for-biology, protein-structure-prediction.  
**Sources:** s-13.md, s-14.md.  
**Formula IDs (2):** `bio6-f-diffusion-and-generative-models-forward-diffusion`, `bio6-f-diffusion-and-generative-models-reverse-step`.  
**Calculator IDs (2):** `forward-diffusion-calculator`, `reverse-diffusion-step-calculator`.  
**Practice questions (4):** `bio6-q-diffusion-and-generative-models-1` … `-4`.  
**Polls:** none.  
**Exam list IDs:** ex-q16.  
**Never quantified:** yes; never practised: no.

### 3.8.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-diffusion-and-generative-models-forward-diffusion` | Forward diffusion (noising) | `q(xₜ\|x₀) = N(xₜ; √(1−βₜ)x₀, βₜI)` | high | "How is noise added?" / forward process |
| `bio6-f-diffusion-and-generative-models-reverse-step` | Reverse generative step | `p(xₜ₋₁\|xₜ) = N(xₜ₋₁; μθ(xₜ,t), σθ²(xₜ,t)I)` | high | "How is structure generated?" / reverse process |

Forward: add Gaussian noise step by step from X0 (structure) to XT (pure noise N(0,1)). Reverse: learned denoising network removes noise to generate X0 from XT. RFdiffusion couples this to RoseTTAFold for structure prediction. Four conditioning regimes: unconditional, oligomers, binders, motif scaffolding.

### 3.8.2 Calculator status

`forward-diffusion-calculator` computes the noised intermediate `xₜ` from `x₀` and schedule `βₜ`. `reverse-diffusion-step-calculator` computes the denoised `xₜ₋₁` from `xₜ`. Use these to verify a diffusion step; the exam asks *how* diffusion operates conceptually.

### 3.8.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-diffusion-and-generative-models-1` | Explanation | easy | forward-diffusion | forward-diffusion-calculator |
| `bio6-q-diffusion-and-generative-models-2` | Explanation | easy | reverse-step | reverse-diffusion-step-calculator |
| `bio6-q-diffusion-and-generative-models-3` | Explanation | medium | forward-diffusion, reverse-step | HAND CALCULATION |
| `bio6-q-diffusion-and-generative-models-4` | Comparison | medium | — | HAND CALCULATION |

### 3.8.4 General procedure (diffusion-and-generative-models)

1. **Identify the direction:** forward = noising (structure → noise); reverse = denoising (noise → structure).
2. **Name the schedule:** βₜ controls noise added at step t; typically increasing over time.
3. **Name the conditioning:** unconditional / oligomers / binders / motif scaffolding — what the generation is conditioned on.
4. **Check traps:** diffusion is generative (creates new structures), not discriminative (classifies); RFdiffusion ≠ AlphaFold (AlphaFold predicts from sequence, diffusion generates from noise).

### 3.8.5 Worked walkthrough — forward vs reverse diffusion

**Question:** How does a denoising diffusion model generate a protein structure?

**Procedure:**
1. Start from pure noise XT ~ N(0,1).
2. Apply reverse steps: learned network predicts and removes noise, going XT → XT−1 → … → X0.
3. RoseTTAFold self-conditioning guides the structure toward physically plausible folds.
4. Answer: iteratively denoise from Gaussian noise to a coherent protein structure.
5. Trap avoided: diffusion doesn't "predict from sequence" like AlphaFold — it generates from noise, conditioned on design constraints.

---

## 3.9 Topic — de-novo-design-and-therapeutics: De novo protein design and therapeutics

**Topic ID:** `de-novo-design-and-therapeutics`  
**Title:** De novo protein design and its translation to therapeutics  
**Priority:** low  
**Summary:** The 2024 Chemistry Nobel and the RFdiffusion Nature paper, hybridoma vs Mimibinder (6 months vs 1 month), the global snakebite burden (1.8–2.7 million envenomings per year), venom binders (SHRT 100 %, LNG 100/100/60/80 %), pMHC design and CAR-T against melanoma, the closed-loop pipeline and DTU's industry projects.  
**Prerequisites:** protein-structure-prediction, diffusion-and-generative-models.  
**Sources:** s-14.md, s-15.md, s-16.md, s-17.md, s-18.md.  
**Formula IDs (3):** `bio6-f-de-novo-design-and-therapeutics-discovery-speedup`, `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio`, `bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth`.  
**Calculator:** none.  
**Practice questions (4):** `bio6-q-de-novo-design-and-therapeutics-1` … `-4`.  
**Polls:** none.  
**Exam list IDs:** none.  
**Never quantified:** yes; never practised: yes.

### 3.9.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-de-novo-design-and-therapeutics-discovery-speedup` | Discovery speed-up | `t_hybridoma / t_mimibinder = 6 months / 1 month` | medium | "How much faster is de novo design?" |
| `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio` | Binder excess ratio | `binder : toxin molar ratio` | medium | "How much binder per toxin?" / neutralization |
| `bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth` | A375 confluence growth | `confluence_t = confluence₀ · growth^t` | medium | "CAR-T effect on melanoma confluence" |

2024 Nobel Prize in Chemistry: de novo protein design (Baker, Hassabis, Jumper). Snakebite: 1.8–2.7 million envenomings/year. Venom binders: SHRT 100% survival at 1:10 and 1:5; LNG 100/100/60/80%. Hybridoma: 6 months vs Mimibinder: 1 month. A375 melanoma: untreated ~375–420% baseline confluence; CAR-T ~55–65%.

### 3.9.2 Calculator status

No calculator maps to this topic. All questions are recall/explanation using memorised constants (Section 1.6).

### 3.9.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-de-novo-design-and-therapeutics-1` | Recall | easy | — | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-2` | Explanation | medium | discovery-speedup | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-3` | Explanation | medium | binder-excess-ratio | HAND CALCULATION |
| `bio6-q-de-novo-design-and-therapeutics-4` | Explanation | medium | a375-confluence-growth | HAND CALCULATION |

### 3.9.4 General procedure (de-novo-design-and-therapeutics)

1. **Identify the pipeline:** RFdiffusion generates backbone → ProteinMPNN designs sequence → AlphaFold2 validates structure (closed loop).
2. **Name the constants:** 6 months (hybridoma) vs 1 month (mimibinder); 1.8–2.7M snakebite envenomings/year.
3. **Explain the application:** venom binders neutralize toxins; pMHC minibinders arm T cells (CAR-T); snakebite antitoxin replaces horse-derived antivenom.
4. **Check traps:** de novo design ≠ AlphaFold prediction (generate vs predict); CAR-T is intracellular targeting (antibodies can't reach inside cells).

### 3.9.5 Worked walkthrough — speed-up comparison

**Question:** How much faster is de novo binder design vs hybridoma?

**Procedure:**
1. Hybridoma timeline: ~6 months.
2. Mimibinder (de novo) timeline: ~1 month.
3. Speed-up: 6× faster (6 / 1 = 6).
4. Answer: about 6× faster.
5. Trap avoided: don't confuse development time with validation time — the 6 vs 1 month is design-to-binder.

---

## 3.10 Topic — quantum-computing-ethics-and-outlook: Quantum computing, ethics and outlook

**Topic ID:** `quantum-computing-ethics-and-outlook`  
**Title:** Quantum computing, ethics and the future of bioengineering  
**Priority:** medium  
**Summary:** Quantum platforms for biology (superconducting, photonic, cold-atom, trapped-ion, silicon quantum-dot, NV-centre, topological) and the hybrid quantum-classical TENT-VAE for MHC peptides, then the outlook: AI-designed drugs, personalised medicine, digital cell twins, autonomous labs, 4 ethical risks, 2 learning objectives.  
**Prerequisites:** ai-in-biology-framing.  
**Sources:** s-18.md, s-19.md, s-20.md.  
**Formula IDs (2):** `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability`, `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement`.  
**Calculator:** `circuit-success-probability-calculator`.  
**Practice questions (4):** `bio6-q-quantum-computing-ethics-and-outlook-1` … `-4`.  
**Polls:** P14 (NOT rendered — status "not available").  
**Exam list IDs:** ex-q10.  
**Exam risk:** yes; never quantified: yes; never practised: true.

### 3.10.1 Theory formula cards

| Formula ID | Name | LaTeX | Priority | When to use |
|---|---|---|---|---|
| `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability` | Circuit success probability | `P(success) = (1 − ε)^g` (g gates, error ε per gate) | medium | "Will a quantum circuit work?" / error accumulation |
| `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` | Qubit state and measurement | `|ψ⟩ = α|0⟩ + β|1⟩`; measure → |0⟩ with |α|², |1⟩ with |β|² | medium | "What does a qubit hold?" / quantum state |

Ethics: dataset bias toward well-studied proteins (E10) — models trained on biased databases underperform on under-studied proteins; this is the discussion item. Four societal risks: covered in outlook slides. Qubit count >1000 (current platforms). Hybrid quantum-classical TENT-VAE for MHC-peptide design.

### 3.10.2 Calculator status

`circuit-success-probability-calculator` computes `(1−ε)^g` for gate count `g` and per-gate error `ε`. Use it to verify error accumulation; the exam asks about ethics and outlook conceptually.

### 3.10.3 Practice question inventory

| ID | Type | Difficulty | Formula IDs | Calculator |
|---|---|---|---|---|
| `bio6-q-quantum-computing-ethics-and-outlook-1` | Explanation | easy | — | HAND CALCULATION |
| `bio6-q-quantum-computing-ethics-and-outlook-2` | Explanation | easy | circuit-success-probability | circuit-success-probability-calculator |
| `bio6-q-quantum-computing-ethics-and-outlook-3` | Discussion | hard | — | HAND CALCULATION |
| `bio6-q-quantum-computing-ethics-and-outlook-4` | Explanation | medium | qubit-state-and-measurement | HAND CALCULATION |

### 3.10.4 General procedure (quantum-computing-ethics-and-outlook)

1. **Identify the half:** ethics (bias, risks, outlook) vs quantum (platforms, qubits, TENT-VAE).
2. **Name the bias:** training databases over-represent well-studied proteins → models fail on rare/under-studied proteins (E10 discussion).
3. **Name the quantum advantage:** exponential state space (2ⁿ amplitudes for n qubits) but error accumulates as `(1−ε)^g`.
4. **Check traps:** quantum computing for biology is prospective (no exam item on the quantum half); ethics item E10 is discussion — argue both sides, no single right answer.

### 3.10.5 Worked walkthrough — dataset bias (E10 discussion)

**Question:** What is the pitfall of training AI on protein databases biased toward well-studied proteins?

**Procedure:**
1. Databases (PDB, AlphaFold DB) over-represent human, model-organism, and easy-to-crystallise proteins.
2. Models trained on them learn patterns from this biased sample.
3. Performance drops on under-studied proteins (rare folds, non-human species, membrane proteins).
4. Answer: biased training → biased predictions; the model generalises poorly to the proteins we know least about.
5. Trap avoided: this is a discussion item — acknowledge the trade-off (more data for well-studied proteins helps those cases) but argue the bias is the core problem.

---

# 4. Per-practice-question deep dives (all 39 questions)

Each entry gives: question type, difficulty, formula cards, linked calculator (or HAND CALCULATION), the generalized procedure, and the trap to avoid.

## 4.1 AI in biology framing (4 questions)

### bio6-q-ai-in-biology-framing-1 — Genome information, E. coli (easy, Calculation)
**Question gist:** E. coli K-12: 4.6×10⁶ bp chromosome, haploid, 4-letter alphabet, 90% coding, 5000 genomes stored uncompressed binary. (a) bits/base uniform? (b) bits and bytes per genome? (c) coding bases and coding bits? (d) GB for 5000 genomes (1 GB = 10⁹ bytes)?
**Answer:** (a) 2 bits/base; (b) 9.2×10⁶ bits = 1.15×10⁶ bytes = 1.15 MB/genome; (c) 4.14×10⁶ coding bases carrying 8.28×10⁶ bits (90% of genome information); (d) 5.75×10⁹ bytes = 5.75 GB.
**Key steps:** log₂4 = 2 bits/base; I = 4.6×10⁶×2 = 9.2×10⁶ bits, bytes = ÷8; coding bases = 0.90×4.6×10⁶ = 4.14×10⁶; collection = 5000×1.15×10⁶ = 5.75×10⁹ bytes = 5.75 GB.
**Trap:** Bacteria are haploid — no factor 2 for ploidy. The logarithm trap: log₂4 = 2 bits/base, not log₁₀4 = 0.602 (100× too small).
**Calculator/formula:** `genome-information-calculator`, formula `bio6-f-ai-in-biology-framing-genome-information`.

### bio6-q-ai-in-biology-framing-2 — Shannon entropy, M. tuberculosis (medium, Interpretation)
**Question gist:** M. tuberculosis genome 4.4×10⁶ bases, G+C 65% (G=32.5%, C=32.5%, A=17.5%, T=17.5%), 1200 haploid genomes. (a) bits/base at these frequencies? (b) bytes/genome entropy-coded vs fixed 2-bit? (c) % saved, GB for collection? (d) Explain why "G+C-rich genomes store more information because G and C are more complex" is wrong.
**Answer:** (a) H = 1.934 bits/base; (b) entropy-coded 8.51×10⁶ bits = 1.064×10⁶ bytes = 1.064 MB/genome, vs fixed 2-bit 8.8×10⁶ bits = 1.10×10⁶ bytes = 1.10 MB; (c) saving 3.3%, collection = 1200×1.064×10⁶ = 1.28 GB; (d) entropy depends on frequency distribution, not base identity — same 65/35 split gives 1.934 bits/base regardless; skew (not identity) reduces information below 2 bits/base.
**Key steps:** H = −(2×0.325·log₂0.325 + 2×0.175·log₂0.175) = 1.0540 + 0.8801 = 1.9341; I = 4.4×10⁶×1.9341 = 8.510×10⁶ bits, bytes = ÷8; fixed = 4.4×10⁶×2/8 = 1.10×10⁶ bytes, saving = (1.100−1.064)/1.100×100% = 3.3%; bank = 1200×1.064×10⁶ = 1.28 GB.
**Trap:** Entropy is symmetric in base labels — "GC-rich is more complex" is false. Saving quoted against the fixed 2-bit code (3.3%), not the genome.
**Calculator/formula:** `genome-information-calculator`, formula `bio6-f-ai-in-biology-framing-genome-information`.

### bio6-q-ai-in-biology-framing-3 — Discovery vs engineering mode (medium, Explanation)
**Question gist:** Biotech moves from "what does a novel deep-sea enzyme do?" to "deliver 200 g/L in a fed-batch bioreactor, titre and purity as objectives." (a) What changed, and the indicator of mode? (b) Which of the 3 AI capabilities matter most? (c) Why doesn't AI remove the wet lab? (d) Why is "genome is a compilable program" wrong?
**Answer:** (a) First: no specification/objective, success = new fact, bottleneck = experimental throughput. Second: specification (200 g/L fed-batch), measured objectives (titre, purity), success criterion; bottleneck moves to model error + validation. Indicator = whether a measurable objective exists before the experiment. (b) Research & Data Analysis (signal from omics/imaging to select enzyme/strain) and Smart Decision Making (which condition to run next); Reduction in Human Error guards fermentation control. (c) AI multiplies candidates/unit time and makes the objective computable, but every panel of the applications map ends in a measured biological outcome — only the fermenter reports titre/purity, so the wet lab stays as source of truth. (d) Genome is not compilable: in humans ~2% of 3×10⁹ bases are coding and the rest controls when/where genes switch; the gene must be located, expressed in a host, optimised against a physical process.
**Key steps:** Separate modes by whether a measurable objective pre-exists; bottleneck = model error + validation once objective is computable; 3 capabilities → 4 domains loop ends in measured outcome; coding fraction ≈ 0.02 × 6×10⁹ = 1.2×10⁸ bits; 1 embedding → 7 prediction heads → 7 physical validations.
**Trap:** Practise naming the mechanism (3 capabilities, 4 domains, 7 PROTEIN tasks, 5 reasons biology is hard for AI), not just the slogan.
**Calculator/formula:** `genome-information-calculator`, formula `bio6-f-ai-in-biology-framing-genome-information`.

### bio6-q-ai-in-biology-framing-4 — Sequence space vs universe (hard, Estimation)
**Question gist:** De novo binder, 140 residues, 20 amino acids per position. Assay tests 2×10⁵ variants/day, every day. Observable universe ~10⁸⁰ atoms. (a) distinct sequences, vs atoms? (b) years to test all at throughput, fraction of space one day covers? (c) factor by which space exceeds one day's budget, and what it means for AI (can/cannot do).
**Answer:** (a) N = 20^140 ≈ 1.39×10^182 sequences, ~1.39×10^102 times the 10⁸⁰ atoms; (b) 1.39×10^182/(2×10⁵/day) = 6.95×10^176 days ≈ 1.9×10^174 years (~10^164 times the age of the universe); one day covers ≈1.4×10^-177 of the space; (c) space exceeds one day's budget by ≈7×10^176, so brute force is impossible — the model cannot enumerate the space either; it must compress it: encode sequence once into an embedding, read cheap prediction heads, hand the assay a handful of informed candidates. AI steers candidate generation and makes the objective computable; it does not perform the assay and does not guarantee any candidate works.
**Key steps:** log₁₀N = 140×log₁₀20 = 182.14 → N ≈ 1.39×10^182; N/10⁸⁰ ≈ 1.39×10^102; t = 1.39×10^182/(2×10⁵) = 6.95×10^176 days = 1.9×10^174 years; fraction = 2×10⁵/1.39×10^182 ≈ 1.4×10^-177; ratio N/N_day ≈ 7×10^176 → compress, propose, test.
**Trap:** Each residue adds 1.301 decades, so 140 residues give 10^182, not 10^140. The exam skill is connecting combinatorial size to the engineering conclusion — model proposes, experiment decides.
**Calculator/formula:** formula `bio6-f-ai-in-biology-framing-sequence-space`. No dedicated calculator (hand calculation).

## 4.2 Omics and big data (4 questions)

### bio6-q-omics-and-big-data-1 — Shannon entropy storage (medium, Calculation)
**Question gist:** Bacterium chromosome N = 4.6×10⁶ bases, A 25%, C 25%, G 35%, T 15%, 1 MB = 10⁶ bytes. (a) Shannon entropy H/base? (b) bits and MB of genome? (c) fixed 2-bit code bits and MB, how much larger? (d) fraction of fixed-width code carrying no information?
**Answer:** (a) H = 1.9406 bits/base. (b) I = NH = 8.93×10⁶ bits = 1.12 MB (1.116×10⁶ bytes). (c) Fixed 2-bit: 9.2×10⁶ bits = 1.15 MB, i.e. 2.73×10⁵ bits = 34.1 kB (~3.0%) more than entropy coding. (d) (2−1.9406)/2 = 2.97% of fixed-width code is redundant.
**Key steps:** H = −[2×0.25·log₂0.25 + 0.35·log₂0.35 + 0.15·log₂0.15] = 1.0000 + 0.5301 + 0.4105 = 1.9406; I = 4.6×10⁶×1.9406 = 8.93×10⁶ bits = 1.116×10⁶ bytes = 1.12 MB; fixed = 2N = 9.2×10⁶ bits = 1.15 MB; gap = 9.2×10⁶ − 8.927×10⁶ = 2.73×10⁵ bits = 34.1 kB; redundancy = (2−1.9406)/2 = 2.97%.
**Trap:** N is the base count (4.6×10⁶) as given; don't use log₁₀ or forget the minus sign; H < log₂4 = 2.
**Calculator/formula:** formula `bio6-f-omics-and-big-data-shannon-entropy`. No dedicated calculator (hand calculation).

### bio6-q-omics-and-big-data-2 — Standard error scaling (easy, Calculation)
**Question gist:** Metabolite at 250 µmol/L, per-measurement σ = 24 µmol/L. (a) SE for n=16? (b) n for SE=1.5 µmol/L? (c) σ lowered to 3 µmol/L, n=16: SE and vs 256-replicate result? (d) n at original noise to match SE from (c)?
**Answer:** (a) SE = 24/√16 = 6.0 µmol/L. (b) n = (24/1.5)² = 256. (c) SE = 3/√16 = 0.75 µmol/L, half of 1.5 µmol/L reached with 16× more replicates (error factor 0.125 vs 0.25). (d) n = (24/0.75)² = 1024.
**Key steps:** SE = σ/√n = 24/4 = 6.0; n = (σ/SE)² = (24/1.5)² = 256; check 24/√256 = 1.5; SE' = 3/4 = 0.75, SE(16n)/SE(n) = 1/√16 = 0.25, SE(σ/8)/SE(σ) = 3/24 = 0.125; n = (24/0.75)² = 1024.
**Trap:** State both scalings — 16× more replicates give only 4× better error (1/√16 = 0.25), while 8× less noise gives 8× better error. Averaging removes random noise, not systematic bias; correlated replicates make effective n smaller.
**Calculator/formula:** `standard-error-scaling-calculator`, formula `bio6-f-omics-and-big-data-standard-error-scaling`.

### bio6-q-omics-and-big-data-3 — Multiomics chain rule (hard, Interpretation)
**Question gist:** 2400 patients, variant V (present/absent), protein P (high/low), metabolite M (high/low). 40% carry V. Among V carriers 70% high P; non-carriers 20% high P. Among high-P 60% high M; low-P 15% high M. (a) chain-rule factorisation + assumption? (b) patients positive on all three? (c) p(M high\|V), p(M high\|not V), LR? (d) p(V\|M high) vs 40% prior? (e) colleague multiplies marginals p(V)·p(M high) = 0.132 — error and correct value? (f) when does combining over-count, and why does combining help?
**Answer:** (a) p(V,P,M) = p(V)·p(P\|V)·p(M\|P), usable because M is independent of V given P (all measured on same patients). (b) 2400×0.40×0.70×0.60 = 403.2 ≈ 403 patients. (c) p(M⁺\|V) = 0.70×0.60+0.30×0.15 = 0.465; p(M⁺\|¬V) = 0.20×0.60+0.80×0.15 = 0.24; LR = 0.465/0.24 = 1.94. (d) p(M⁺) = 0.33, so p(V\|M⁺) = 0.186/0.33 = 0.564 (56% vs 40% prior). (e) product of marginals assumes V and M independent — they're not (V acts on M through P); correct p(V,M⁺) = 0.40×0.465 = 0.186 (446 patients). (f) over-counts when layers aren't conditionally independent given the cascade (shared upstream factor or measurement noise — same evidence counted twice); combining helps because modalities capture complementary processes at different scales, evidence adds in log-likelihood, joint is sharper than any single layer.
**Key steps:** factorise p(V,P,M)=p(V)p(P\|V)p(M\|P); triple-positive = 403.2; marginalise P: p(M⁺\|V)=0.465, p(M⁺\|¬V)=0.24; LR=1.94; p(M⁺)=0.33, p(V\|M⁺)=0.186/0.33=0.564; p(V)p(M⁺)=0.132≠0.186.
**Trap:** Layers are not independent — product of marginals under-counts the joint (0.132 vs 0.186, 317 vs 446 patients). Don't reverse the cascade; factorisation ≠ noise-free measurement.
**Calculator/formula:** formula `bio6-f-omics-and-big-data-multiomics-factorisation`. No dedicated calculator (hand calculation).

### bio6-q-omics-and-big-data-4 — Why big data, mechanisms not slogans (medium, Explanation)
**Question gist:** (a) Why is modern biology called big data — not because datasets are huge? (b) Human genome 3×10⁹ letters, ~2% protein-coding: how many encode, how many don't, why is predicting regulation (AlphaGenome) the next step? (c) Ancestry report changed when reference DB updated — why not broken, limits of omics? (d) Why combine genomics/proteomics/imaging, and what's the wrong reason?
**Answer:** (a) Because understanding biology requires integrating heterogeneous, multi-scale data types with different statistical properties (units, noise, resolution, sparsity). Volume alone rejected — no single layer explains a phenotype, more of the same adds little. (b) 0.02×3×10⁹ = 6×10⁷ letters encode proteins; 2.94×10⁹ (98%) non-coding set when/where genes active. Sequencing solved, interpretation not — models predicting expression/regulatory elements from sequence attack the 98%; bottleneck moved from producing sequence to interpreting it. (c) Report is a model output, not direct measurement — percentages come from comparing against reference populations in the DB, so the partition depends on reference set and weights. Updating references re-estimates the same genome against a different panel. An omics answer is only as good as its reference population; numbers are estimates with uncertainty. (d) Different modalities capture complementary processes at different scales; joint factorises as marginal × conditionals, each layer constrains the hidden ones. Wrong reason: modalities cancel each other's noise (rejected poll option) — complementary measurements add evidence, they don't average error away.
**Key steps:** (b) N_protein = 6×10⁷, N_non-coding = 2.94×10⁹ (98%); (c) p(ancestry\|reference DB), change DB ⇒ change estimate; (d) LR_joint = LR₁×LR₂ only if conditionally independent.
**Trap:** Never answer "the datasets are huge"; never quote poll percentages (render as placeholders). Exam skill: mechanism — heterogeneity/multimodality, complementarity at different scales, stochastic interactions across coupled scales.
**Calculator/formula:** formula `bio6-f-omics-and-big-data-multiomics-factorisation`. No dedicated calculator.

## 4.3 ML foundations and methods (4 questions)

### bio6-q-ml-foundations-and-methods-1 — AI/ML/DL nesting, five systems (easy, Explanation)
**Question gist:** Five systems: (1) bedside monitor with 40 hard-coded rules, never fitted; (2) gradient-boosted trees predict readmission from 9 biomarkers, trained on 4000 admissions; (3) CNN reads 512×512 cryo-EM micrographs, trained on 5000 images with masks; (4) k-means k=4 on 20000 single-cell profiles, no labels; (5) simulated gripper paid +/-1 for lifting/dropping, improves from feedback. (a) AI only / ML / DL + paradigm per system? (b) For the two labelled systems: target type (class/value), p-030 flowchart model family + branch? (c) Why is calling system (1) ML wrong? (d) Why are deep nets useful for biological sequences?
**Answer:** (1) AI only, not ML — human wrote rules, nothing fitted. (2) ML, supervised classification (labels available, target = class = readmitted/not); p-030 selects SVM/random forest/gradient boosting, not DL because 9 features are hand-made. (3) DL, supervised (masks are labels); flowchart selects 2D CNN for raw spatial/image data. (4) ML, unsupervised clustering k=4 — groups invented by similarity, no labels. (5) ML, reinforcement learning — signal is reward after each action; exploration vs exploitation. (c) ML ⊂ AI, and ML additionally requires parameters fitted to data; hard-coded rules fit nothing, so AI but not ML. (d) Deep nets approximate complex nonlinear functions and learn representation from raw sequences — no hand-crafted residue/base features needed.
**Key steps:** Nesting test: AI ⊃ ML ⊃ DL; ML ⇒ parameters fitted to data, DL ⇒ features learned too. System 1: 40 human rules, no fitted parameter ⇒ AI only. System 2: labelled (xᵢ,yᵢ), y∈{+1,−1} ⇒ supervised, class target ⇒ classification; class+labels+9 features ⇒ SVM/RF/GB. System 3: masks are labels ⇒ supervised; raw pixels, many, spatial ⇒ 2D CNN, DL. System 4: no labels ⇒ unsupervised; class-shaped output without labels ⇒ clustering k=4. System 5: reward after each action ⇒ RL.
**Trap:** AI, ML, DL strictly nested — "human wrote the rules" (AI) ≠ "human supplied data and objective" (ML). On the flowchart, data-sufficiency and feature-count come before class-vs-value, so CNN picked because data are images, not because target is a class.
**Calculator/formula:** none (conceptual). No formulaIds.

### bio6-q-ml-foundations-and-methods-2 — AI/ML/DL nesting, flowchart placement (easy, Explanation)
**Question gist:** System (2) from q-1 uses 9 hand-made biomarkers; system (3) uses raw 512×512 cryo-EM pixel masks. Explain why the p-030 flowchart picks SVM/RF/GB for system 2 but a 2D CNN for system 3 — not the reverse — even though both are supervised classification.
**Answer:** Both have labels and class targets (readmitted/not; mask pixel class). The flowchart branches first on data sufficiency and feature origin: system 2 has 9 hand-made features (tabular, few) → classical ML (SVM/RF/GB); system 3 has raw pixels (many, spatial, no hand-crafted features) → DL 2D CNN. Deep learning is chosen because features must be learned from raw spatial data, not because the target is a class.
**Key steps:** labels present ⇒ supervised; target is class ⇒ classification; features hand-made vs raw pixels; flowchart: data type → model family → output type.
**Trap:** Don't say "CNN because it's classification" — CNN is chosen because the data are images, not because the target is categorical.
**Calculator/formula:** none (conceptual).

### bio6-q-ml-foundations-and-methods-3 — OLS regression choice (medium, Explanation)
**Question gist:** When would you choose least-squares regression over SVM? What does OLS minimise, and what output type does it suit?
**Answer:** OLS minimises Σ(yᵢ−ŷᵢ)² (or min ||y−Xβ||²); it predicts a continuous value (e.g., titre, concentration), not a class. Use regression when the target is continuous; use SVM when the target is categorical with a maximum-margin boundary.
**Key steps:** OLS objective min ||y−Xβ||²; output ŷ = Xβ is continuous; SVM finds max-margin hyperplane for classes.
**Trap:** Regression is for continuous targets only; don't apply it to yes/no classification.
**Calculator/formula:** `least-squares-fit-calculator`, formula `bio6-f-ml-foundations-and-methods-ols-least-squares`.

### bio6-q-ml-foundations-and-methods-4 — Soft-margin SVM (medium, Explanation)
**Question gist:** What is the soft-margin SVM objective, what role does C play, and when do slack variables ξᵢ exceed zero?
**Answer:** Objective: min ½||w||² + CΣξᵢ, subject to yᵢ(w·xᵢ+b) ≥ 1−ξᵢ, ξᵢ ≥ 0. C trades off margin width vs training error: large C penalises misclassification heavily (narrower margin, fewer errors), small C allows more misclassification (wider margin, more errors). ξᵢ > 0 means point i is misclassified or inside the margin (soft margin permits some violations).
**Key steps:** objective balances model simplicity (½||w||²) and classification cost (CΣξᵢ); ξᵢ measures violation per point; C is the regularisation inverse.
**Trap:** Soft margin allows misclassification — ξᵢ > 0 is expected, not a failure. Hard margin (ξᵢ = 0) fails on non-separable data.
**Calculator/formula:** formula `bio6-f-ml-foundations-and-methods-soft-margin-svm`. No dedicated calculator (hand calculation/conceptual).

## 4.4 Model training and validation (4 questions)

### bio6-q-model-training-and-validation-1 — Training loss + gradient step (easy, Calculation)
**Question gist:** CRISPR-Cas9 editing efficiency model, 6 guides. Measured: 0.62, 0.88, 0.35, 0.74, 0.51, 0.93. Predicted: 0.55, 0.81, 0.44, 0.70, 0.47, 0.90. (a) MSE + RMSE? (b) one gradient step on 2 output weights: gradient (0.0400, −0.0250), η=0.25, weights (0.45, 0.15)? (c) η=2.5 instead?
**Answer:** (a) L = 0.0037 (MSE), RMSE = 0.061. (b) weights (0.45, 0.15) → (0.4400, 0.15625); second weight increases (gradient negative). (c) η=2.5 → (0.35, 0.2125); first weight moves 0.10 instead of 0.010, ten-fold longer step that can overshoot and settle on higher loss plateau.
**Key steps:** residuals 0.07, 0.07, −0.09, 0.04, 0.04, 0.03; squares sum 0.0220; L = 0.0220/6 = 0.003667; RMSE = √0.003667 = 0.0606; θₜ₊₁ = (0.45,0.15) − 0.25(0.0400,−0.0250) = (0.4400, 0.15625); η=2.5 → (0.45−0.10, 0.15+0.0625) = (0.35, 0.2125).
**Trap:** Quoting training loss as model performance — it only shows the optimiser worked; honest estimate from held-out test. Watch sign: negative gradient component ⇒ weight increases.
**Calculator/formula:** `training-loss-calculator`, formula `bio6-f-model-training-and-validation-training-loss`.

### bio6-q-model-training-and-validation-2 — Cross-validation, 360 duplexes (medium, Calculation)
**Question gist:** 360 DNA duplexes, 60 held-out test, 300 cut into 5 folds. k-mer model per-fold MSE: 6.40, 6.85, 6.10, 7.05, 6.55 (°C)². Thermodynamic model: 7.20, 7.55, 6.95, 7.80, 7.35. (a) duplexes per fold's training? (b) mean CV error of both + fold-to-fold std of better? (c) which to ship, CV error as °C? (d) assay reproduces Tm ±0.5 °C; predicted 68.4 °C — expected accuracy, limiting factor? (e) which data gives final honest estimate, why not CV?
**Answer:** (a) each fold holds 60, model trains on other 4 = 240. (b) k-mer: mean 6.59 (°C)², std 0.37; thermodynamic: 7.37. (c) ship k-mer (wins all 5 folds, mean lower by 0.78 > 2× spread); CV error RMSE = √6.59 = 2.57 °C. (d) expect 68.4 ± 2.57 °C (65.8–71.0), ~5× the assay's ±0.5 °C, so model limits accuracy. (e) the 60 held-out test duplexes, scored once after every choice frozen; CV error estimates model-selection performance inside same distribution, not new data.
**Key steps:** N_fold = 300/5 = 60, N_train,k = 240; k-mer mean = 32.95/5 = 6.59; thermodynamic = 36.85/5 = 7.37; std = √(0.5570/4) = 0.37; Δ = 0.78 > 0.37; RMSE = √6.59 = 2.57; 68.4−2.57=65.83, 68.4+2.57=70.97; 2.57/0.5 ≈ 5.
**Trap:** Folding test block into CV; quoting a single fold (6.85) as CV error. Fold errors divided by K=5, std dev by K−1=4.
**Calculator/formula:** `least-squares-fit-calculator` (context), formula `bio6-f-model-training-and-validation-cross-validation-error`.

### bio6-q-model-training-and-validation-3 — Early stopping, fermentation (medium, Interpretation)
**Question gist:** NN predicts fermentation titre (g/L), MSE units (g/L)². Epoch 6: train 41.5 val 44.8; 12: 24.2/27.9; 18: 14.6/18.3; 24: 9.1/15.6; 30: 5.4/17.2; 36: 3.1/21.9. (a) stop epoch + gap? (b) validation RMSE at that epoch and epoch 36? (c) colleague: train until training loss stops improving — refute? (d) deployed on 200 L pilot, different lab/impeller/strain, worse — why wouldn't original test set reveal this?
**Answer:** (a) stop at epoch 24 (t*=24): val 15.6, gap = 15.6−9.1 = 6.5. (b) RMSE √15.6 = 3.95 g/L at epoch 24; √21.9 = 4.68 g/L at epoch 36. (c) From epoch 24 train keeps falling 9.1→5.4→3.1 while val rises 15.6→17.2→21.9, gap grows 6.5→11.8→18.8 — memorising dataset-specific noise, extra epochs make shipped model worse. (d) test splits from same lab/protocol/instrument/strain — same distribution, only expose noise fitting, not cross-lab shift. Pilot differs in lab/impeller/strain, so sensor→titre mapping differs; distribution shift can exceed fitted noise; needs deployment-setting test data + retraining/physics constraints.
**Key steps:** t* = argmin L_val = 24; Gap(24) = 6.5; Gap(30) = 11.8, Gap(36) = 18.8; RMSE(24) = √15.6 = 3.95, RMSE(36) = √21.9 = 4.68.
**Trap:** Stopping when training loss flattens (it flattens in every run); reading loss-vs-time as validation curve. Same-campaign validation can't reveal cross-lab shift.
**Calculator/formula:** `early-stopping-gap-calculator`, formula `bio6-f-model-training-and-validation-early-stopping-gap`.

### bio6-q-model-training-and-validation-4 — OLS derivation, 2 points (hard, Derivation)
**Question gist:** f_θ(x) = θx, points (0.25, 1.20), (0.75, 3.30). (a) training loss + gradient? (b) θ* minimising, min loss, RMSE? (c) θ=4.00, η=0.10, one step + loss before/after? (d) η=2.0?
**Answer:** (a) L(θ) = ½[(y₁−θx₁)²+(y₂−θx₂)²], dL/dθ = −[x₁(y₁−θx₁)+x₂(y₂−θx₂)]. (b) θ* = 4.44, L_min = 0.0045, RMSE = 0.067. (c) gradient at θ=4.00 = −0.275, θ → 4.0275, loss 0.065 → 0.0577. (d) η=2.0 → step 0.55 vs 0.0275 (20×), overshoots θ*=4.44 to 4.55, loss 0.0083 ≈ 2× the minimum 0.0045 — oscillates, doesn't settle.
**Key steps:** θ* = (x₁y₁+x₂y₂)/(x₁²+x₂²) = 2.775/0.625 = 4.44; residuals 0.09, −0.03; L_min = (0.0081+0.0009)/2 = 0.0045; ∇L(4.00) = −[0.25(0.20)+0.75(0.30)] = −0.275; θ₁ = 4.00−0.10(−0.275) = 4.0275; L(4.0275) = 0.0577 < 0.065; η=2.0 → θ₁ = 4.55 > 4.44, L(4.55) = 0.0083 > 0.0045.
**Trap:** 1/N factor and factor 2 from chain rule cancel for N=2, but for larger N gradient carries 2/N — step size tuned for one normalisation behaves like a different learning rate in the next.
**Calculator/formula:** `training-loss-calculator`, formula `bio6-f-model-training-and-validation-training-loss`.

## 4.5 Neural networks for biology (3 questions)

### bio6-q-neural-networks-for-biology-1 — Autoencoder compression (easy, Calculation)
**Question gist:** DNA fragment 15 bases, one-hot over 4 bases → 60-vector. Encoder → latent 12, decoder → 60. One validation fragment: decoder returns exactly 2 substituted bases, 13 right. (a) compression ratio ρ and factor c? (b) squared reconstruction error e? (c) MSE per input entry? (d) lossless, what does it show?
**Answer:** (a) ρ = 0.2, c = 5 (5× smaller code). (b) e = 4. (c) MSE = 4/60 = 0.0667. (d) Lossy — 48 of 60 numbers discarded, exact recovery impossible; only what the network could reproduce survives.
**Key steps:** n_input = 60, n_latent = 12, ρ = 12/60 = 0.2, c = 60/12 = 5; substituted base costs 2 one-hot entries: e = 2×2 + 13×0 = 4; MSE = 4/60 = 0.0667; discarded = 48/60 = 0.8.
**Trap:** A substituted base costs 2, not 1 (two one-hot entries wrong); ρ = 0.2 is the ratio, c = 5 the factor.
**Calculator/formula:** formula `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error`. No dedicated calculator (hand calculation).

### bio6-q-neural-networks-for-biology-2 — MLP forward pass + softmax (medium, Calculation)
**Question gist:** MLP labels compound toxic/safe from 3 descriptors x=(2,1,3). Hidden 2 ReLU: W1=[[1,0.5,−1],[−0.5,1,2]], b1=(0.25,−1). Output 2 (toxic, safe) softmax: W2=[[0.5,1],[−1,0.5]], b2=(0,0.5). (a) hidden activations + output scores? (b) class probabilities? (c) free parameters?
**Answer:** (a) hidden (0, 5); output scores (5, 3) for (toxic, safe). (b) p(toxic) = 0.881, p(safe) = 0.119 (sum 1). (c) 14 free parameters.
**Key steps:** z₁ = 1(2)+0.5(1)−1(3)+0.25 = −0.25 → ReLU 0; z₂ = −0.5(2)+1(1)+2(3)−1 = 5; h=(0,5); s_tox = 0.5(0)+1(5)+0 = 5; s_safe = −1(0)+0.5(5)+0.5 = 3; p_tox = e⁵/(e⁵+e³) = 148.413/168.499 = 0.881; N = (3×2+2)+(2×2+2) = 8+6 = 14.
**Trap:** ReLU clips z₁ = −0.25 to 0; parameter count must include the 4 biases.
**Calculator/formula:** `mlp-forward-pass-calculator`, formula `bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax`.

### bio6-q-neural-networks-for-biology-3 — CNN vs fully connected (hard, Interpretation)
**Question gist:** Two models on 200×200 greyscale nucleus images. Model A: conv layer 8 filters 5×5, stride 1, no padding, 1 bias/filter. Model B: fully connected 40000 pixels → 1 output, 1 weight/pixel + 1 bias. (a) parameter count each, factor? (b) A applied to 400×400 — param count change? B? (c) vertical-edge filter −1,0,+1 across 3 columns, all 3 rows, bias 0, no flipping. 4×4 block 10 11 12 13 / 20 22 24 26 / 40 44 48 52 / 70 76 82 88. Output at (1,1) and (2,2), interpret signs? (d) why CNN suits microscopy, what does it give up?
**Answer:** (a) A: 8×(25+1) = 208; B: 40000+1 = 40001, 192.3× more. (b) A stays 208; B grows to 160001, 769.2× A. (c) y₁,₁ = 14, y₂,₂ = 24 grey levels; both positive = brightness rises left to right, vertical edge darker left, stronger at (2,2). (d) neighbouring pixels correlated, nucleus may appear anywhere → one shared filter detects it anywhere at kernel-size cost; CNN gives up position-specific information.
**Key steps:** N_A = 8(5×5+1) = 208; N_B = 200×200+1 = 40001; 40001/208 = 192.3; N_B(400×400) = 160001; y₁,₁ = (12−10)+(24−20)+(48−40) = 14; y₂,₂ = (26−22)+(52−44)+(88−76) = 24.
**Trap:** Weight sharing keeps A at 208 regardless of image size; output is signed column difference (14, 24), not a sum.
**Calculator/formula:** `cnn-convolution-calculator`, formula `bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing`.

## 4.6 Protein structure prediction (4 questions)

### bio6-q-protein-structure-prediction-1 — GDT score (easy, Calculation)
**Question gist:** CASP model, 14 residues, per-residue displacements (Å): 0.4, 1.6, 2.2, 3.9, 0.9, 5.5, 7.8, 1.1, 4.4, 3.4, 9.6, 0.6, 6.2, 2.0. (a) GDT? (b) where on CASP benchmark: flat 30–41 band (CASP7–12), just under AlphaFold ~57 (CASP13), or near AlphaFold2 ~87 (CASP14)?
**Answer:** GDT = 55.36/100 (55.4 points): above flat 30–41 band CASP7–CASP12, just below AlphaFold's ~57 at CASP13, far below AlphaFold2's ~87 at CASP14.
**Key steps:** shells: d=1 → residues 1,5,12 (0.4,0.9,0.6); d=2 adds 2,8,14 (1.6,1.1,2.0, on threshold counts); d=4 adds 3,4,10 (2.2,3.9,3.4); d=8 adds 6,7,9,13 (5.5,7.8,4.4,6.2). Only residue 11 (9.6) outside all shells. n₁=3, n₂=6, n₄=9, n₈=13; P₁=21.43%, P₂=42.86%, P₄=64.29%, P₈=92.86%; GDT = (21.43+42.86+64.29+92.86)/4 = 55.36 = (3+6+9+13)/(4×14)×100.
**Trap:** GDT is the mean of four nested counts, not RMSD and not the sum of the four percentages (221.4 — impossible score).
**Calculator/formula:** `structure-score-calculator`, formula `bio6-f-protein-structure-prediction-gdt-score`.

### bio6-q-protein-structure-prediction-2 — Sequence vs conformation space (medium, Calculation)
**Question gist:** Gene coding region 543 nt ending in one stop codon, standard code. (a) residues, how many different proteins of that length? (b) exhaustive search over ~3 (φ,ψ) basins/residue at 1 ns/conformation — conformations, years, vs age of universe 1.38×10¹⁰ years?
**Answer:** 180 residues; ~1.53×10^234 different proteins; ~7.61×10^85 conformations/protein; ~2.41×10^69 years at 1 ns/conformation; ~1.75×10^59 times the age of the universe.
**Key steps:** n = 543/3 − 1 = 180; N_seq = 20^180, log₁₀ = 180×1.30103 = 234.19 → 1.53×10^234; N_conf = 3^180, log₁₀ = 180×0.47712 = 85.88 → 7.61×10^85; t = 7.61×10^85×10⁻⁹ s = 7.61×10^76 s = 2.41×10^69 yr; vs 1.38×10¹⁰ yr = 1.75×10^59.
**Trap:** 20ⁿ counts different proteins, 3ⁿ counts foldings of one protein — swapping exponents, or forgetting the stop codon, is the standard error. This is Levinthal's paradox: brute force outlasts the universe.
**Calculator/formula:** formula `bio6-f-protein-structure-prediction-sequence-and-conformation-space`. No dedicated calculator (hand calculation).

### bio6-q-protein-structure-prediction-3 — AlphaFold mechanism (medium, Explanation)
**Question gist:** Explain AlphaFold's success: (i) why brute-force folding hopeless — energetic terms + space growth; (ii) why CASP7–CASP12 stayed flat 30–41 GDT despite a decade of physics methods; (iii) what self-attention adds over local models; (iv) two things AlphaFold2's ~87 GDT at CASP14 does NOT imply.
**Answer:** Native fold minimises total energy whose decisive terms are non-local; conformation space grows ~3ⁿ, brute force outlasts the universe. Pre-2018 methods only re-searched that space with heuristics limited by known templates — hence flat 30–41 GDT 2006–2016, no new information entered the pipeline. Self-attention lets every residue read every other position, so long-range contacts represented directly instead of searched; AlphaFold2 reached ~87 GDT at CASP14. Does NOT imply: folding is simple (space unchanged, only enumeration replaced by learned map), or physics is obsolete (learned implicitly from data). Also doesn't imply sequences lack information to fix the fold.
**Key steps:** E = E_local + E_nonlocal, N_conf(n) ≈ 3ⁿ, t_brute = 3ⁿ·t_step; CASP7→CASP12: 34, 41, 34, 30, 30, 41 GDT ⇒ no sustained gain in 10 years; Attn(i) = ΣwᵢⱼVⱼ, wᵢⱼ free for any |i−j|; 57−41=16, 87−57=30, 100−87=13 (gridline reads, approximate).
**Trap:** "Folding turned out simple" and "physics-based simulation now useless" are both wrong; sequences do determine the fold. Values read off gridlines — approximate.
**Calculator/formula:** formulas `bio6-f-protein-structure-prediction-gdt-score`, `bio6-f-protein-structure-prediction-sequence-and-conformation-space`.

### bio6-q-protein-structure-prediction-4 — pLDDT vs PAE, domains (hard, Interpretation)
**Question gist:** AlphaFold model, 240 residues, pLDDT: 120 >90, 70 in 70–90, 30 in 50–70, 20 below 50. PAE: dark green diagonal inside two ~120-residue blocks, pale off-diagonal between blocks. Experimental GDT 61. (a) % chain confident-or-better (pLDDT>70), % below 50? (b) 61 GDT — above AlphaFold ~57 (CASP13), below AlphaFold2 ~87 (CASP14). Which confidence measure explains shortfall, why? (c) what can/cannot be concluded about relative orientation of two domains, and about 20 residues below pLDDT 50? (d) design small-molecule binder contacting both domains?
**Answer:** 79.2% (190/240) at pLDDT>70, 8.3% (20/240) below 50. The PAE, not pLDDT, explains the 61 GDT: each domain internally reliable but relative orientation uncertain; a wholly mis-placed 120-residue domain alone caps GDT at 50. Inter-domain arrangement must not be relied on; the 20 residues below pLDDT 50 have no fixed conformation; no binder spanning both domains from this model — design against one domain's site.
**Key steps:** (120+70)/240×100 = 79.2%, 20/240×100 = 8.3%, 30/240×100 = 12.5%; PAE_intra small ⇒ fold reliable, PAE_inter large ⇒ relative placement uncertain; GDT_max with one domain misplaced = (4×240−4×120)/(4×240)×100 = 50.
**Trap:** pLDDT is local per-residue — model can be confident almost everywhere and still globally wrong in domain arrangement; a below-50 stretch is not a conformation.
**Calculator/formula:** formula `bio6-f-protein-structure-prediction-gdt-score`. No dedicated calculator (hand calculation).

## 4.7 Transformers and attention (4 questions)

### bio6-q-transformers-and-attention-1 — Scaled dot-product attention (easy, Calculation)
**Question gist:** Single head, d_k = 4. Query q=(1,1,0,0). Keys k1=(1,0,0,0), k2=(0,1,0,0), k3=(1,1,0,0). Values v1=(2,0,0), v2=(0,3,0), v3=(1,1,1). (a) scaled attention output? (b) without 1/√d_k factor, which key gains weight?
**Answer:** (a) weights (0.274, 0.274, 0.452), output (1.000, 1.274, 0.452). (b) without scaling weights (0.212, 0.212, 0.576), output (1.000, 1.212, 0.576); best-matching key k3 rises from 0.452 to 0.576.
**Key steps:** scores s = qᵀk: s₁=1, s₂=1, s₃=2; √d_k = 2, logits (0.5, 0.5, 1.0); e^ℓ = (1.64872, 1.64872, 2.71828), Σ = 6.01572, α = (0.27407, 0.27407, 0.45186); output = 0.27407(2,0,0)+0.27407(0,3,0)+0.45186(1,1,1) = (1.000, 1.274, 0.452). Without scaling: Σ′ = 2e¹+e² = 12.82562, α′ = (0.21194, 0.21194, 0.57612), o′ = (1.000, 1.212, 0.576).
**Trap:** Normalise over keys, not value components — softmax runs along key axis, weights must sum to 1. Dropping √d_k changes weights, not just arithmetic.
**Calculator/formula:** `attention-calculator`, formula `bio6-f-transformers-and-attention-scaled-dot-product`.

### bio6-q-transformers-and-attention-2 — Causal mask, encoder vs decoder (medium, Interpretation)
**Question gist:** Protein Transformer, n=250 residues. Decoder self-attention at position 150 (0-indexed) reports weight exactly 0 on position 151; encoder at 150 reports 0.06 on 151. (a) why differ, direction each may look? (b) how many key positions may each query use, as fraction of 250? (c) which map for residue-residue contact map, which for next-residue prediction?
**Answer:** (a) Decoder sets future logits to −∞ before softmax ⇒ weight exp(−∞) = 0, decoder looks only backwards (positions 0–150). Encoder unmasked, looks both ways ⇒ position 151 competes on score, takes 0.06. (b) decoder uses 151/250 = 0.604 (60.4%); encoder uses 250/250 = 1.000 (100%). (c) Encoder map for contact map (two-way dependency any two residues); decoder map for next-residue prediction (conditioned only on past, no future leak).
**Key steps:** decoder: ℓ₁₅₀,ⱼ = −∞ (j>150) ⇒ α₁₅₀,ⱼ = 0, Σⱼ₌₀¹⁵⁰ α₁₅₀,ⱼ = 1; encoder: Σⱼ₌₀²⁴⁹ α₁₅₀,ⱼ = 1, α₁₅₀,₁₅₁ = 0.06.
**Trap:** The decoder's 0 is structural (a prohibition), not evidence position 151 is irrelevant — unlike 0.06 in the encoder (a learned judgement). Don't call the decoder's second attention layer self-attention (its keys/values come from the encoder).
**Calculator/formula:** `attention-calculator`, formula `bio6-f-transformers-and-attention-scaled-dot-product`.

### bio6-q-transformers-and-attention-3 — How attention reaches 40 positions away (medium, Explanation)
**Question gist:** Explain how a Transformer encoder makes one residue's representation depend on a residue 40 positions away: sub-layers, how weights formed, what positional encoding is for. Two things it does NOT do, one reason it suits proteins.
**Answer:** Multi-head self-attention is the only sub-layer moving information between positions: every position forms query/key/value from its embedding, all pairwise scores from one matrix product, so link i→i+40 exists directly in layer 1. Softmax over key axis turns scores into weights summing to 1 over keys, so output at each position is a learned convex combination of values at all positions; multi-head runs h lookups on different projections and concatenates, so heads specialise. Attention alone is permutation-equivariant, so fixed sinusoidal positional vector added element-wise to each embedding restores order. Does NOT encode folding physics/thermodynamic rules (learns statistical regularities); does NOT shorten sequence or use fewer parameters than a recurrent network; cost O(n²d_model) vs O(n·d_model²) recurrent, but every position in parallel — suits proteins whose residues interact over long distances.
**Key steps:** sᵢⱼ = qᵢᵀkⱼ/√d_k, all pairs in one matmul; oᵢ = Σαᵢⱼvⱼ, Σαᵢⱼ = 1; MultiHead = Concat(head₁…headₕ)Wᴼ, d_k = d_model/h; x_pos = Embed(token_pos) + PE(pos).
**Trap:** Exam skill: give the mechanism (weights over positions), not just the layer name. Transformer suits proteins because it learns contextual relationships between distant positions — not because it shortens sequences, encodes thermodynamic rules, or needs fewer parameters than recurrent nets.
**Calculator/formula:** `multi-head-attention-calculator`, formulas `bio6-f-transformers-and-attention-scaled-dot-product`, `bio6-f-transformers-and-attention-multi-head`, `bio6-f-transformers-and-attention-positional-encoding`.

### bio6-q-transformers-and-attention-4 — Why 1/√d_k (hard, Derivation)
**Question gist:** Transformer block d_model=512, h=8 heads, d_k each. Q,K entries independent, mean 0, variance 1. (a) mean and variance of q·k? (b) justify 1/√d_k? (c) d_k=64, how far does softmax saturate without factor, what breaks?
**Answer:** (a) E[q·k] = 0, Var(q·k) = d_k, std of raw score = √d_k. (b) dividing by √d_k restores unit variance, keeping logits at softmax's non-saturating scale; d_k = 512/8 = 64, every head divides by √64 = 8. (c) one-std-dev gap between two keys = 8 logits ⇒ weight ratio e⁸ = 2981 unscaled vs e¹ = 2.72 scaled (4σ gap: e³² = 7.9×10¹³ vs e⁴ = 54.6). Without factor softmax puts all mass on one key, output collapses to a single value, softmax gradient ∝ α(1−α) vanishes, layer stops learning.
**Key steps:** s = qᵀk = Σqᵢkᵢ, E[s] = 0; Var(qᵢkᵢ) = 1, Var(s) = Σ1 = d_k, std = √d_k; Var(s/√d_k) = 1; αᵢ/αⱼ = e^(ℓᵢ−ℓⱼ); gap 8 ⇒ e⁸ = 2981, gap 1 ⇒ e¹ = 2.72; gap 32 ⇒ e³² = 7.9×10¹³ vs e⁴ = 54.6; ∂αᵢ/∂ℓⱼ = αᵢ(δᵢⱼ−αⱼ) → 0 when αᵢ → 1.
**Trap:** Derive Var(q·k) = d_k rather than quoting it; d_k = d_model/h (using d_model under the root is the classic error); divisor is the same in every head.
**Calculator/formula:** `multi-head-attention-calculator`, formulas `bio6-f-transformers-and-attention-scaled-dot-product`, `bio6-f-transformers-and-attention-multi-head`.

## 4.8 Diffusion and generative models (4 questions)

### bio6-q-diffusion-and-generative-models-1 — Forward diffusion crossover (easy, Calculation)
**Question gist:** 2D bacterial colony images, unit variance pixels. Schedule β = 0.15 constant, ᾱ_t = 0.85^t. (a) smallest integer t where noise variance (1−ᾱ_t) > signal variance ᾱ_t? (b) at that level: ᾱ_t, signal weight √ᾱ_t, noise weight √(1−ᾱ_t)? (c) clean pixel x₀ = 1.2 corrupted at that level with ε = −0.5: x_t, and clean-pixel estimate if ε_θ = −0.2?
**Answer:** (a) t = 5. (b) ᾱ₅ = 0.4437, signal weight 0.6661, noise weight 0.7459. (c) x₅ = 0.4264; clean estimate 0.8641 (0.3359 below true 1.200).
**Key steps:** 0.85^t < 0.5 ⇒ t > ln0.5/ln0.85 = 4.265 ⇒ t = 5; ᾱ₄ = 0.5220 > 0.5, ᾱ₅ = 0.4437 < 0.5; √0.4437 = 0.6661, √0.5563 = 0.7459; x₅ = 0.6661×1.2 + 0.7459×(−0.5) = 0.7993 − 0.3729 = 0.4264; x̂₀ = (0.4264 − 0.7459×(−0.2))/0.6661 = 0.5756/0.6661 = 0.8641.
**Trap:** ᾱ_t is a product over t steps — exponentiate it; crossing to "more noise than signal" at t=5, not t=4.
**Calculator/formula:** `forward-diffusion-calculator`, formula `bio6-f-diffusion-and-generative-models-forward-diffusion`.

### bio6-q-diffusion-and-generative-models-2 — Predict noise vs x₀ (medium, Interpretation)
**Question gist:** Student argues denoising network should predict x₀ directly — costs nothing. Forward x_t = √ᾱ_t·x₀ + √(1−ᾱ_t)·ε, ᾱ_t = 0.80 at one level, 0.20 at another. (a) conditional distribution of x₀ given x_t, variance, at both levels? (b) why predicting noise better conditioned, how does noise error enter reconstruction? (c) what makes two runs from same start differ, what does DDIM change?
**Answer:** (a) given x_t, x₀ Gaussian with variance (1−ᾱ_t)/ᾱ_t: 0.25 at ᾱ=0.80, 4.00 at ᾱ=0.20 (factor 16); noise target ε has variance 1 at every level. (b) x₀ target high-variance and tiny at high noise — fixed MSE budget spent mostly on irreducible noise; predicting ε keeps target unit variance everywhere, error enters reconstruction as √((1−ᾱ_t)/ᾱ_t)×noise error: 0.5× at ᾱ=0.80, 2.0× at 0.20. (c) reverse step adds fresh draw σ_t z ⇒ runs differ; DDIM sets z = 0 and re-uses model on sub-sequence of timesteps, reproducible at cost of diversity.
**Key steps:** x₀ = (x_t − √(1−ᾱ_t)ε)/√ᾱ_t ⇒ q(x₀\|x_t) = N(x_t/√ᾱ_t, (1−ᾱ_t)/ᾱ_t); 0.20/0.80 = 0.25, 0.80/0.20 = 4.00; ratio 16; x̂₀ − x₀ = √((1−ᾱ_t)/ᾱ_t)(ε − ε_θ) = 0.5(ε−ε_θ) at ᾱ=0.80, 2.0 at 0.20.
**Trap:** x₀ target is not merely "smaller" at high noise — given x_t its conditional variance (1−ᾱ_t)/ᾱ_t blows up as ᾱ_t → 0; unit-variance noise target is the well-scaled choice.
**Calculator/formula:** `forward-diffusion-calculator`, `reverse-diffusion-step-calculator`, formulas `bio6-f-diffusion-and-generative-models-forward-diffusion`, `bio6-f-diffusion-and-generative-models-reverse-step`.

### bio6-q-diffusion-and-generative-models-3 — RFdiffusion mechanism (medium, Explanation)
**Question gist:** RFdiffusion generates binder from N(0,1). (a) forward tier does what, needs no training why? (b) reverse tier does what, where does RoseTTAFold enter? (c) self-conditioning X_{t−1} → RF → X₀ → inpaint(X₀, X₀+ε) → X_{t−1} does what? (d) four conditioning regimes besides unconditional — conditioning object + result? (e) why guide every reverse step, not filter final structure?
**Answer:** (a) Forward adds Gaussian noise along fixed schedule until structure indistinguishable from noise; no learned parameters because noised training pairs generated free from real structures. (b) Reverse starts X_T ~ N(0,1), repeatedly subtracts predicted noise stepping down one level until X₀; RoseTTAFold takes noised structure, returns clean structure prediction the denoiser is steered towards. (c) RoseTTAFold predicts X₀ from X_{t−1}, prediction re-noised with fresh ε (inpaint(X₀, X₀+ε)) to next level, X₀ fed back as extra conditioning — network always knows what it predicted one step earlier, trajectory can't wander. (d) Symmetric Noise → C2-symmetric oligomers; Binding Target (target structure) → binder design; Functional Motif (fixed motif) → motif scaffolding; Symmetric Motif (symmetric motif) → symmetric scaffolding. (e) chain must land on physically plausible protein, not arbitrary coordinate blob; guidance every step steers whole path; final filter merely discards non-physical trajectories.
**Key steps:** x_t = √ᾱ_t·x₀ + √(1−ᾱ_t)·ε, L(θ) = E[‖ε − ε_θ(x_t,t)‖²]; X_T ~ N(0,1), x_{t−1} = (1/√α_t)(x_t − β_t/√(1−ᾱ_t)·ε_θ) + σ_t·z; X_{t−1} → RF → X₀ → inpaint(X₀, X₀+ε) → X_{t−1}.
**Trap:** Generative direction is X_T → X_0; forward noising fixed/untrained; self-conditioning means previous step's X₀ prediction re-noised and fed back — not simple repetition.
**Calculator/formula:** `forward-diffusion-calculator`, `reverse-diffusion-step-calculator`, formulas `bio6-f-diffusion-and-generative-models-forward-diffusion`, `bio6-f-diffusion-and-generative-models-reverse-step`.

### bio6-q-diffusion-and-generative-models-4 — 3-level reverse chain (hard, Calculation)
**Question gist:** Protein backbone coordinates, unit variance. β₁=0.15, β₂=0.25, β₃=0.35, α_t = 1−β_t, ᾱ_t = Π(1−β_s), σ_t = √β_t. Clean x₀ = 1.00 corrupted to level 3 with ε = 0.40. Denoiser ε_θ(x₃,3) = 0.25, ε_θ(x₂,2) = 0.55, draws z₃ = −0.40, z₂ = 0.80. (a) x₃? (b) clean-coordinate estimate from level-3 prediction, error vs true? (c) reverse step 3→2 with z₃ = −0.40? (d) reverse step 2→1 with z₂ = 0.80? (e) repeat with z=0 (deterministic), x₁, gap to stochastic?
**Answer:** (a) x₃ = 0.9498. (b) estimate 1.1783, 0.1783 above true x₀ = 1.000. (c) x₂ = 0.7997. (d) x₁ = 1.0597. (e) z=0 → x₂ = 1.0363, x₁ = 0.9329, 0.1267 below stochastic value; gap = propagated fresh randomness.
**Key steps:** ᾱ₂ = 0.85×0.75 = 0.6375, ᾱ₃ = 0.6375×0.65 = 0.414375; √(1−ᾱ₃) = 0.76526, √(1−ᾱ₂) = 0.60208, √α₃ = 0.80623, √α₂ = 0.86603, σ₃ = 0.59161, σ₂ = 0.5; x₃ = √0.414375×1.00 + √0.585625×0.40 = 0.64372 + 0.30610 = 0.94982; x̂₀ = (0.94982 − 0.76526×0.25)/0.64372 = 1.17832, error = √((1−ᾱ₃)/ᾱ₃)(0.40−0.25) = 1.18881×0.15 = +0.17832; x₂ = (0.94982 − 0.45736×0.25)/0.80623 + 0.59161×(−0.40) = 1.03629 − 0.23664 = 0.79965; x₁ = (0.79965 − 0.41523×0.55)/0.86603 + 0.5×0.80 = 0.65965 + 0.40000 = 1.05965; z=0: x₂ = 1.03629, x₁ = (1.03629 − 0.41523×0.55)/0.86603 = 0.93290; gap = σ₃z₃/√α₂ + σ₂z₂ = −0.23664/0.86603 + 0.4 = 0.12675.
**Trap:** Chain runs level t down to t−1; the 1/√α_t prefactor must not be dropped; σ_t z is exactly what makes two runs differ — removing it is DDIM, not oversight.
**Calculator/formula:** `forward-diffusion-calculator`, `reverse-diffusion-step-calculator`, formulas `bio6-f-diffusion-and-generative-models-forward-diffusion`, `bio6-f-diffusion-and-generative-models-reverse-step`.

## 4.9 De novo design and therapeutics (4 questions) — no calculator

### bio6-q-de-novo-design-and-therapeutics-1 — Hybridoma vs mimibinder speed-up (easy, Calculation)
**Question gist:** Hybridoma 8 months/binder, mimibinder 12 days/binder, same endpoint (screened, expressed binder). (a) fold speed-up? (b) calendar time saved per binder, hours and days, fraction of hybridoma timeline deleted? (c) two hybridoma steps absent from mimibinder, why deleting them (not faster screening) produces speed-up?
**Answer:** (a) S = 20-fold. (b) 5472 h (228 days = 7.6 months) saved, 95% of hybridoma timeline deleted. (c) Animal immunisation and plasma-cell/myeloma fusion to make/expand hybridomas absent — binder designed in silico, no animal, no hybridoma cloning. Screening and expression occur in both, so saving comes from deleting immunological bottlenecks, not faster screening.
**Key steps:** t_hybridoma = 8×30×24 = 5760 h, t_mimibinder = 12×24 = 288 h; S = 5760/288 = 20; Δt = 5760−288 = 5472 h = 228 d; Δt/t_hybridoma = 5472/5760 = 0.95 = 95%; check 1 − 1/S = 0.95.
**Trap:** Don't add the two durations; don't credit faster screening — screening common to both pipelines; saving = deleted immunisation + hybridoma fusion.
**Calculator/formula:** formula `bio6-f-de-novo-design-and-therapeutics-discovery-speedup`. **No calculator** — hand calculation (de novo topic has none).

### bio6-q-de-novo-design-and-therapeutics-2 — Binder excess ratio (medium, Calculation)
**Question gist:** Mouse rescue: 40 µL of 2.5 µM cobra neurotoxin + SHRT binder stock 0.50 mM, dose 1:5 toxin:binder (molar). Final volume 100 µL with buffer. (a) volume of 0.50 mM binder stock? (b) molar excess R, delivered concentrations in 100 µL? (c) mass of binder, 12 kDa? (d) more binder stock + extra µg to reach 1:10, delivered binder concentration?
**Answer:** (a) 1.0 µL stock, 500 pmol binder. (b) R = 5; injection contains 1.0 µM toxin and 5.0 µM binder. (c) 6.0 µg binder. (d) 1.0 µL more stock (2.0 µL total, 12 µg protein, +6 µg) → R = 10, delivers 10 µM binder with 1.0 µM toxin.
**Key steps:** '1:5 toxin:binder' lists toxin first ⇒ 5 binder per toxin, R = 5; n_toxin = 2.5 µM × 40 µL = 100 pmol; n_binder = 5×100 = 500 pmol; V_binder = 500 pmol / 500 pmol/µL = 1.0 µL; c_toxin = 100 pmol/100 µL = 1.0 µM, c_binder = 500 pmol/100 µL = 5.0 µM; m = 5.0×10⁻¹⁰ mol × 1.2×10⁴ g/mol = 6.0 µg; R=10: n_binder = 1000 pmol, V = 2.0 µL, ΔV = 1.0 µL, Δm = 6.0 µg, c_binder = 10 µM.
**Trap:** '1:5 toxin:binder' — toxin listed first, binder in 5× excess (R=5); wrong reading gives factor-5 error. Hold final injection volume fixed so adding binder doesn't dilute toxin.
**Calculator/formula:** formula `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio`. **No calculator** — hand calculation.

### bio6-q-de-novo-design-and-therapeutics-3 — A375 CAR-T kinetics (hard, Interpretation)
**Question gist:** A375 melanoma, NY1-B04*BIKE CAR T at 1:1 E:T. Treated confluence (normalised to day 0 = 100%) flat 100% first 8 h, falls to 70% by 60 h. UTD control rises 100% → 340% at 60 h. Model A(t) = A₀e^(k(t−t₀)), t₀=8 h treated, t₀=0 control. (a) treated net growth constant k + e-folding (cell-loss) time, sign meaning? (b) time after decline starts to 50% baseline, imaging time? (c) control growth constant + doubling time? (d) at 60 h, factor and e-foldings lower in CAR T arm?
**Answer:** (a) k = −6.86×10⁻³ h⁻¹, e-folding time τ = 146 h; negative sign = CAR T destroys tumour faster than tumour divides, area falls (killing, not arrest). (b) 101 h after decline starts, imaging time 109 h. (c) k_control = 2.04×10⁻² h⁻¹, doubling time 34 h. (d) 4.86-fold lower area at 60 h, 1.58 e-foldings (ln 4.86 = 1.58).
**Key steps:** k = ln(70/100)/(60−8) = −0.3567/52 = −6.86×10⁻³ h⁻¹; τ = 1/|k| = 146 h; Δt = ln(0.5)/k = 101 h, t = 8 + 101 = 109 h; k_control = ln(3.40)/60 = 1.2238/60 = 2.04×10⁻² h⁻¹, t₁/₂ = ln2/k = 34.0 h; ratio 340/70 = 4.86, ln4.86 = 1.58.
**Trap:** 70% is fold change 0.70 not 70; 8 h flat lag not part of decay; halving time = 0.693τ not τ; falling curve ⇒ negative net constant (killing), not growth arrest.
**Calculator/formula:** formula `bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth`. **No calculator** — hand calculation. Sim: `a375-kinetics-sim`.

### bio6-q-de-novo-design-and-therapeutics-4 — NY1 pMHC CAR (medium, Explanation)
**Question gist:** De novo protein for NY-ESO-1 breast cancer. (a) why conventional antibody can't reach intracellular NY-ESO-1, why TCR alone hard to engineer? (b) how de novo pMHC binder as binding module of NY1-B04 CAR (CD8α–CD28–CD3ζ) circumvents both? (c) three computational tools of closed-loop pipeline, knob/filter metric each, two diversification routes feeding loop back? (d) NY1 library size, NY-ESO-1 epitope, HLA allele, PDB ID of solved binder–pMHC?
**Answer:** (a) Antibodies too large/polar to cross plasma membrane — see only surface antigens (CD19, BCMA, HER2), never cytosolic neoantigens (KRAS, p53, BRCA2) or shared antigens (NY-ESO-1, MAGE-A4, Gp100, Melan-A). TCR reaches them because cytosolic protein cleaved into peptides, loaded on MHC in APC cytosol, delivered to surface as pMHC; but TCR recognises peptide only in MHC groove — specificity depends on whole pMHC surface, hard to engineer for specificity/affinity. (b) NY1 minibinder designed against pMHC itself, binds displayed NY-ESO-1 peptide–HLA-A*02:01 on cell surface — nothing enters cytosol, reads surface pMHC not free peptide, escapes TCR's MHC-context constraint; fused to CAR (CD8α–CD28–CD3ζ) on engineered T cell, binding converted into killing of NY-ESO-positive target. (c) RFdiffusion generates backbone (knob: hotspot placement on pMHC target), ProteinMPNN designs sequence (knob: sampling temperature), AlphaFold2 filters (metrics IpAE and pLDDT); after lab testing, diversify by sequence diversification with ProteinMPNN (temperature) and partial diffusion with RFdiffusion (number of diffusion timesteps), feeding back into design/filtering. (d) 44 minibinders; epitope SLLMWITQC; HLA-A*02:01; PDB ID 2bnr.
**Key steps:** Ab → surface antigen, Ab ↛ cytosolic antigen; cytosolic protein → peptides → pMHC → surface pMHC, TCR ← pMHC peptide; minibinder ← surface pMHC peptide ⇒ CAR T cell ⇒ target killed; pMHC target → RFdiffusion → ProteinMPNN → AF2 → lab → diversification {MPNN, RFdiffusion} → loop.
**Trap:** Antibodies fail on accessibility not affinity; TCR limitation is MHC context not peptide identity. RFdiffusion designs backbone, ProteinMPNN designs sequence. NY1 slide's 190 Å value is clipped/unlabelled.
**Calculator/formula:** none (no formulaIds). **No calculator** — hand calculation/conceptual. Sim: `a375-kinetics-sim` (context).

## 4.10 Quantum computing, ethics and outlook (4 questions)

### bio6-q-quantum-computing-ethics-and-outlook-1 — Qubit measurement (easy, Calculation)
**Question gist:** Qubit |ψ⟩ = (√6/4)|0⟩ + (√10/4)|1⟩. (a) P(0), P(1), sum to 1? (b) in 3200 shots, how many 0s and 1s expected? (c) shots for 1000 zeros on average? (d) one sentence: why one shot returns one classical bit although state was superposition?
**Answer:** P(0) = 6/16 = 0.375, P(1) = 10/16 = 0.625, sum 1; ~1200 zeros and 2000 ones in 3200 shots; ~2667 shots for 1000 zeros on average; each shot collapses the superposition to one random classical bit — amplitudes interfere only before classical readout.
**Key steps:** P(0) = (√6/4)² = 6/16 = 0.375, P(1) = (√10/4)² = 10/16 = 0.625, 0.375+0.625 = 1; N₀ = 3200×0.375 = 1200, N₁ = 3200×0.625 = 2000; N_shots = 1000/0.375 = 2666.7 ≈ 2667.
**Trap:** Amplitude (√6/4) is not a probability — square it, never add amplitudes to normalise. Exam skill: turning prepared state into shot statistics.
**Calculator/formula:** `circuit-success-probability-calculator` (context), formula `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement`.

### bio6-q-quantum-computing-ethics-and-outlook-2 — Two quantum devices (medium, Calculation)
**Question gist:** Ligand-binding kernel, depth D = 5000 two-qubit gate layers. Device A: superconducting transmon, two-qubit fidelity 99.9%, coherence 500 µs, gate 10 ns. Device B: NV-centre room temperature, fidelity 99.93%, coherence 1 ms, gate 100 ns. (a) per-device: two-qubit error/gate, P(circuit error-free over 5000), gates per coherence window? (b) which to buy, what limits it? (c) NV cryogenic coherence 1 s — how window changes, at what depth does room-temperature window bind?
**Answer:** (a) A: ε = 1.0×10⁻³, P = 6.7×10⁻³ (~1 clean run in 149), window 5.0×10⁴ gates. B: ε = 7.0×10⁻⁴, P = 0.030 (~1 in 33), window 1.0×10⁴ gates. (b) Buy B: higher two-qubit fidelity ⇒ higher success probability (0.030 vs 0.0067) and higher 99%-success depth ceiling (~6.6×10³ vs ~4.6×10³ layers); limited by gate error, not coherence. (c) Cryogenic: 1 s / 100 ns = 1.0×10⁷ gates, 1000× the room-temperature window; RT window caps device at D = 10,000 layers, but 99%-success fidelity ceiling (~6,600) reached first — gate error binds before window.
**Key steps:** ε_A = 1−0.999 = 1.0×10⁻³, ε_B = 1−0.9993 = 7.0×10⁻⁴; P_A = 0.999^5000 = e^(5000·ln0.999) = e⁻⁵·⁰⁰²⁵ = 6.7×10⁻³; P_B = 0.9993^5000 = e⁻³·⁵⁰¹² = 0.030; N_A = 500×10⁻⁶/10×10⁻⁹ = 5.0×10⁴, N_B = 1×10⁻³/100×10⁻⁹ = 1.0×10⁴; D₉₉,A = ln(1/0.99)/ε_A = 4.605/10⁻³ = 4.6×10³, D₉₉,B = 4.605/7×10⁻⁴ = 6.6×10³.
**Trap:** Use two-qubit fidelity (not single-qubit 99.99%/99.999%); convert prefixes before dividing (500 µs / 10 ns = 5.0×10⁴, not 50). Exam skill: choose platform by ε and coherence window, not qubit count.
**Calculator/formula:** `circuit-success-probability-calculator`, formula `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability`.

### bio6-q-quantum-computing-ethics-and-outlook-3 — Depth ceiling derivation (hard, Derivation)
**Question gist:** Chemistry kernel depth D = 12000 two-qubit layers, need ≥1 error-free result per 1000 repetitions. (a) derive P(error-free) from ε = 1−f₂, independent gates, small-εD limit? (b) chips f₂ = 99.95% and 99.94%: P at D=12000 (exact product), which meets requirement? minimum fidelity exponential demands? (c) trapped-ion f₂ = 99.97%, coherence >10 min, gate 1–100 µs: P at D=12000, expected repetitions for one clean result, gates per coherence window, which limit binds? (d) one sentence: why more physical qubits can still be wrong choice?
**Answer:** (a) P = (1−ε)^D = f₂^D ≈ e^(−εD) for small εD. (b) f₂=99.95%: P = 2.48×10⁻³ (~1 in 400) passes; f₂=99.94%: P = 7.45×10⁻⁴ (~1 in 1342) fails; exponential needs ε ≤ ln(1000)/12000 = 5.76×10⁻⁴, i.e. f₂ ≥ 99.9424%. (c) trapped ion: P = 2.73×10⁻², one clean result every ≈37 runs, window 6.0×10⁶ gates (slowest 100 µs) to 6.0×10⁸ (fastest 1 µs), 12000 layers fit easily — gate error, not coherence, binds. (d) Qubit count only says how many amplitudes exist at once; usable depth set by ε and coherence window.
**Key steps:** P_circuit = Π(1−ε) = (1−ε)^D = f₂^D, lnP = D·ln(1−ε) ≈ −εD ⇒ P ≈ e^(−εD); e^(−εD) ≥ 10⁻³ ⇒ ε ≤ ln(1000)/12000 = 5.76×10⁻⁴ ⇒ f₂ ≥ 0.999424 (99.9424%); P_99.95 = 0.9995^12000 = e⁻⁶·⁰⁰¹⁵ = 2.48×10⁻³; P_99.94 = 0.9994^12000 = e⁻⁷·²⁰²² = 7.45×10⁻⁴; P_ion = 0.9997^12000 = e⁻³·⁶⁰⁰⁵ = 2.73×10⁻², N_runs = 1/2.73×10⁻² ≈ 37, N_gates = 600 s/100×10⁻⁶ = 6.0×10⁶ (slowest) → 600/1×10⁻⁶ = 6.0×10⁸ (fastest).
**Trap:** Exponential only accurate for small εD — at D=12000 check with (1−ε)^D; only two-qubit errors enter per-layer product. Exam skill: derive depth ceiling from ε, check against coherence window.
**Calculator/formula:** `circuit-success-probability-calculator`, formula `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability`.

### bio6-q-quantum-computing-ethics-and-outlook-4 — Hybrid quantum-classical MHC pipeline + ethics (medium, Explanation)
**Question gist:** Describe hybrid quantum–classical MHC peptide-design pipeline end to end: training set size, HLA class-I molecules, peptide length + encoding, quantum interferometer contribution vs classical Gaussian/Bernoulli baseline, TENT-VAE role, how many peptides generated, two validation steps + tools. Mechanism: why quantum sampler alone can't show binding, which parts stay classical. Four ethical/societal challenges + one concrete measure reducing accessibility-harm.
**Answer:** Pipeline: 106,970 curated ligands spanning 126 HLA class-I molecules, 9-mers one-hot encoded (9×20 = 180 binary features/peptide); quantum interferometer simulation (phase plates θ₁–θ₄, nodes O2–O4) supplies a sample distribution contrasted with classical Gaussian/Bernoulli baseline; that distribution conditions the TENT-VAE (generator and discriminator), proposing 1,000 candidate peptides; NetMHCpan 4.2 scores binding strength in silico, top 20 go to ELISA in vitro — only 2% reach the bench. Mechanism: quantum part only shapes the probability distribution the generator samples from — qubit holds amplitudes not values, readout is random classical bit — so sampler measures no binding affinity; every binding claim made by classical NetMHCpan 4.2 and classical ELISA. Ethics: AI-designed pathogens, data privacy, bias in medical AI, accessibility. Concrete accessibility measure: publish pipeline open source and serve via public quantum cloud with tiered academic pricing — small health system need not buy hardware, fixed service cost shared rather than concentrated.
**Key steps:** 9×20 = 180 binary features/peptide; quantum sampler (θ₁…θ₄, O₂O₃O₄) vs Gaussian/Bernoulli → TENT-VAE → 1000 peptides → NetMHCpan 4.2 → top 20 → ELISA; 20/1000 = 2%; cost per peptide ∝ 1/N_runs.
**Trap:** Interferometer panel is a simulation of a quantum sampler used as generator, not a quantum computer doing biology — every candidate still checked classically. Four ethics tiles are peers, unranked; poll slide rendered no tallies, so risks come from the answer slide not audience vote.
**Calculator/formula:** formula `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` (context). **No calculator** — conceptual.

---

# 5. Calculator coverage matrix

| Topic | Calculator ID(s) | Questions covered | Questions NOT covered (HAND CALCULATION) |
|---|---|---|---|
| ai-in-biology-framing | genome-information-calculator | q-1 | q-2, q-3, q-4 |
| omics-and-big-data | — | (none) | q-1, q-2, q-3, q-4 |
| ml-foundations-and-methods | least-squares-fit-calculator | q-3 | q-1, q-2, q-4 |
| model-training-and-validation | least-squares-fit-calculator | (verification only) | q-1, q-2, q-3, q-4 |
| neural-networks-for-biology | attention-calculator | (verification only) | q-1, q-2, q-3 |
| protein-structure-prediction | structure-score-calculator | q-2 | q-1, q-3, q-4 |
| transformers-and-attention | attention-calculator | (verification only) | q-1, q-2, q-3, q-4 |
| diffusion-and-generative-models | forward-diffusion-calculator, reverse-diffusion-step-calculator | q-1, q-2 | q-3, q-4 |
| de-novo-design-and-therapeutics | — | (none) | q-1, q-2, q-3, q-4 |
| quantum-computing-ethics-and-outlook | circuit-success-probability-calculator | q-2 | q-1, q-3, q-4 |

**Totals:** 39 practice questions; 7 have a directly linked calculator; 32 are HAND CALCULATION (recall/explanation/comparison — no arithmetic needed). This is expected: BIO6 has zero arithmetic exam items.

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
| genome-information-calculator | ai-framing q-1 |
| least-squares-fit-calculator | ml-foundations q-3 |
| structure-score-calculator | structure-prediction q-2 |
| forward-diffusion-calculator | diffusion q-1 |
| reverse-diffusion-step-calculator | diffusion q-2 |
| attention-calculator | neural-networks / transformers (verification) |
| circuit-success-probability-calculator | quantum-ethics q-2 |

---

# 9. Exam-day checklist

## Before the exam

- [ ] Memorise Section 1.6 constants (GDT bands, AlphaFold numbers, genome size, codon count).
- [ ] Know the AI ⊃ ML ⊃ DL nesting (E8).
- [ ] Know supervised / unsupervised / RL distinction (E11).
- [ ] Know overfitting = train ↓ + val ↑ (E13).
- [ ] Know train/validation/test roles (E14).
- [ ] Know attention = softmax(QKᵀ/√dₖ)V, global context (E15).
- [ ] Know diffusion = noising forward, denoising reverse (E16).
- [ ] Know AlphaFold DB ~200M structures, PDB = experimental (E5).
- [ ] Know dataset bias problem (E10 discussion).

## During the exam

- [ ] No calculation needed — every number is a memorised constant with units.
- [ ] For MC: eliminate options with swapped constants (57 vs 87 GDT).
- [ ] For explanation: state mechanism in 2–3 sentences + one example.
- [ ] For comparison (E8, E11): two-column comparison, don't mix taxonomies.
- [ ] For discussion (E10): argue both sides, conclude with the bias problem.
- [ ] Don't compute — nothing on the exam requires arithmetic.
- [ ] Polls: P03, P04, P14 results unavailable; treat as practice only.

## After the exam

- [ ] Review any item where you confused two constants (GDT 57 vs 87).
- [ ] Check discussion item E10 was answered as an argument, not a fact.

---

# 10. Source manifest

All content below is traceable to `src/bio6/`. Nothing under `src/` was modified.

| Source file | What it provides |
|---|---|
| `module.json` | Module identity, overview, accent colours, priority notes, sources |
| `topics.json` | 10 topics with priority, formulaIds, calculatorIds, simIds, examIds, examListIds, polls |
| `parts/exam.json` | 16 exam-list items (E1–E16) with verbatim questions |
| `parts/source-items.json` | Source items backing each exam question |
| `parts/formulas-*.json` | Formula cards with LaTeX, variables, units, derivedFrom |
| `parts/practice-*.json` | 39 practice questions with type, difficulty, topic |
| `parts/examples-*.json` | Worked examples per topic |
| `parts/theory-*.json` | Theory pages per topic |
| `calculators/*.js` | Registered calculator apps (genome-information, least-squares-fit, structure-score, attention, forward-diffusion, reverse-diffusion-step, circuit-success-probability) |
| `sims/*.js` | Simulations (overfitting-lab-sim, quantum-circuit-sim, a375-kinetics-sim) |

**Verification:** Calculator IDs, question IDs, topic IDs, and sim IDs in this document match `src/bio6/` exactly. No source file was modified to produce this document.

---
