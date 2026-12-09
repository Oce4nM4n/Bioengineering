# BIO6 — AI and big data in biology: expanded exam-prep guide

**Module:** BIO6 — AI and big data in biology (DTU 27020, Bioengineering / Polytechnical Foundation)
**Exam list:** List_exam_questions_BIO6.pdf (16 items, E1–E16) plus 14 live Vevox polls P01–P14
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

This section tells you, for any amount of time you have, which part of this guide to open first, which topic to drill, and which trap to watch. All IDs below match `src/bio6/` exactly.

## 2.1 Quick-start flows

| Time you have | What to do | Where in this guide |
|---|---|---|
| 30 minutes before the exam | Read the topic tiers, memorise the GDT band and constants, run the trap checklist | §1.4–1.6, §8.3 |
| 2 hours | Do one practice question per high-priority topic (protein structure, ML foundations, model training, omics, neural networks) and check its trap note | §4, one question per topic |
| Full pass (1–2 days) | Work every practice question in §4 in order, then the worked workflows A–F in §7, then the calculator matrix in §5 | §4, §7, §5 |
| Weak on one topic only | Read that topic's deep dive in §3, then its 2–4 practice questions in §4 | §3, §4 |

Start with the high-priority topics: protein structure prediction (7 items), model training and validation (5), ML foundations and methods (5), omics and big data (4), neural networks for biology (4). These five topics carry 25 of the 30 analysed items.

## 2.2 Reading order tied to exam items

| If the exam item is... | Read first |
|---|---|
| E1, E5, E6 (AlphaFold breakthrough, PDB/AFDB, folding challenge) | §3.6 protein structure prediction, then §4.6 |
| E2, E4 (omics data type, big data for PPI) | §3.2 omics and big data, then §4.2 |
| E3 (neural nets help predict structure) | §3.6 + §3.5 together |
| E7 (sequence pattern recognition) | §3.5 neural networks for biology |
| E8, E11 (AI/ML/DL nesting; supervised/unsupervised/RL) | §3.3 ML foundations and methods |
| E9 (transfer learning advantage) | §3.3 ML foundations — note the slides never introduce it; learn from the list |
| E10 (dataset bias toward well-studied proteins) | §3.10 quantum/ethics outlook, bias tile |
| E13 (overfitting), E14 (train/val/test split) | §3.4 model training and validation |
| E15 (attention in Transformers) | §3.7 transformers and attention |
| E16 (denoising diffusion operation) | §3.8 diffusion and generative models |

## 2.3 Trap checklist (T1–T7 plus the diffusion backwards trap)

Run this before every practice question and again in the exam:

- **T1 Wrong question set.** The exam list file is named `List_exam_questions_BIO5.pdf` with a BIO5 header — its content is BIO6 AI material. Do not bring BIO5 content (a different module) into BIO6 answers.
- **T2 Stem slides never stated.** Several exam claims (e.g. E9 transfer learning, E10 bias) are not on any slide; learn them from the exam list itself.
- **T3 Gridline reads as measurements.** CASP GDT values (~34/41/57/87) are read off gridlines; treat them as approximate, never exact.
- **T4 Poll results never rendered.** P03, P04, P14 have no results; P09's body is empty; p-024/p-025 and p-064/p-066 show placeholders. Never quote a poll percentage.
- **T5 pLDDT / PAE confusion.** pLDDT is per-residue local confidence; PAE is pairwise relative placement. A model can be 79% confident locally and still be globally wrong in its domain arrangement.
- **T6 Units / ratios dropped.** Every number carries units (bits/base, GDT points, °C, h⁻¹, uM) and every ratio has a direction (`1:5 toxin:binder` = 5 binder per toxin).
- **T7 Flattened taxonomies.** AI ⊃ ML ⊃ DL is strict nesting; supervised/unsupervised/RL are distinct paradigms, not interchangeable labels.
- **Diffusion backwards trap.** The generative chain runs from pure noise X_T down to X_0, never X_0 up to X_T. Forward noising is fixed and untrained; reverse denoising is the learned step.

## 2.4 Daily drill plan (5 days)

- Day 1 — AI framing + omics: questions 1–4 and 5–8, entropy and sequence-space arithmetic.
- Day 2 — ML foundations + model training: questions 9–16, OLS/SVM/hinge loss, CV error, early stopping.
- Day 3 — Neural networks + protein structure: questions 17–24, MLP/CNN/autoencoder, GDT, Levinthal.
- Day 4 — Transformers + diffusion: questions 25–32, scaled dot-product attention, forward/reverse diffusion.
- Day 5 — De novo + quantum/ethics: questions 33–39, speed-up/binder excess/A375 growth, qubit measurement, circuit success.

Each day ends by re-reading the trap checklist (§2.3) and the quick-reference tables (§8).

---

# 3. Per-topic deep dives (all 10 topics)

Each topic lists what is tested, the exam items it answers, its key formulas and constants, a one-line worked anchor, its traps, its calculator/sim, and one drill question. Topic order follows the tier table (§1.4), high first.

## 3.1 Topic 6 — Protein structure prediction (high, 7 items)

**Exam items:** E1 (AlphaFold breakthrough), E3 (neural nets for structure), E5 (PDB/AFDB databases), E6 (folding search space), P10, P11, P12 (polls, rendered). Largest exam cluster.

**What is tested:** protein primer (4 levels of organisation, structure determines function); codon table (64 codons, 3 STOP, AUG start); CASP7–CASP14 median free-modelling accuracy on the GDT 0–100 scale; the AlphaFold and AlphaFold2 step changes; reading AlphaFold DB output via pLDDT and PAE; Levinthal search space.

**Key formulas / constants:**
- GDT = (P₁ + P₂ + P₄ + P₈)/4, the mean of four nested threshold counts at 1/2/4/8 Å.
- Sequence space: 20ⁿ sequences; conformation space ≈ 3ⁿ (Levinthal).
- Codons: 64 total, 3 STOP, AUG start.
- GDT band: CASP7–CASP12 flat ~34/41/34/30/30/41; AlphaFold CASP13 ~57; AlphaFold2 CASP14 ~87.
- AlphaFold DB: ~200 million structures.

**One-line anchor:** GDT is the mean of four nested shell counts, not RMSD and not the sum of the four percentages; a mis-placed 120-residue domain caps GDT at ~50 even if pLDDT is high everywhere.

**Traps:** T3 (GDT gridline reads approximate), T5 (pLDDT vs PAE confusion), T6 (codons: 64/3/AUG).

**Calculator:** `structure-score-calculator` (GDT from per-residue displacements). **Sim:** none.

**Drill question:** bio6-q-protein-structure-prediction-1 — GDT = 55.36 for 14 residues; sits just below AlphaFold's ~57, far below AlphaFold2's ~87.

## 3.2 Topic 4 — Model training and validation (high, 5 items)

**Exam items:** E13 (overfitting), E14 (train/val/test split + CV), P05, P06, P09 (polls, rendered).

**What is tested:** train/validation/test splitting; k-fold cross-validation (5 folds + 1 held-out test block); one-hot vs continuous encoding; underfit/good-fit/overfit; learning rate; early stopping; 5 reasons biology is hard for AI; 10 deep-learning rules.

**Key formulas / constants:**
- Training loss: L = SSE/N = ⅟NΣ(yᵢ − f_θ(xᵢ))²; gradient step θₜ₊₁ = θₜ − η∇L.
- CV error: Ē = ⅟KΣEₖ (K = 5 folds; std dev over K − 1 = 4).
- Early stopping: stop at min of validation loss; gap = L_val − L_train grows under overfitting.
- 5 folds + 1 held-out test block.

**One-line anchor:** The honest performance estimate comes from the held-out test block scored once after every choice is frozen; the validation curve picks the stopping epoch, never the training curve.

**Traps:** T6 (units on loss, (g/L)²), T2 (early stopping fires at validation minimum, not training plateau).

**Calculator:** `training-loss-calculator`, `early-stopping-gap-calculator`, `least-squares-fit-calculator`. **Sim:** `overfitting-lab-sim`.

**Drill question:** bio6-q-model-training-and-validation-2 — 360 duplexes, 5 folds, k-mer vs thermodynamic CV error, RMSE = √6.59 = 2.57 °C vs assay ±0.5 °C.

## 3.3 Topic 3 — ML foundations and methods (high, 5 items)

**Exam items:** E8 (AI ⊃ ML ⊃ DL), E9 (transfer learning), E11 (learning paradigms), E12 (neural nets in ML), P08 (poll, rendered).

**What is tested:** AI ⊃ ML ⊃ DL strict nesting; supervised/unsupervised/reinforcement learning taxonomy; method-selection decision tree; classical methods (regression, SVM, gradient boosting, PCA, clustering); transfer learning advantage (pre-trained model fine-tuned for a new task — the slides never introduce it, so learn from the list).

**Key formulas / constants:**
- OLS: β₁ = Sxy/Sxx, β₀ = ȳ − β₁x̄; line passes through (t̄, ȳ).
- SVM hinge loss: L = max(0, 1 − yf); margin M = 2/‖w‖; soft-margin objective ½‖w‖² + CΣξᵢ.
- Transfer learning: fine-tune a pre-trained model for a new task; main advantage is reusing learned representations with little new data.

**One-line anchor:** AI includes every programmed machine; ML adds fitted parameters; DL adds learned features. A hard-coded rule set is AI but not ML.

**Traps:** T2 (transfer learning never stated on slides), T7 (flattened taxonomies — supervised/unsupervised/RL are distinct paradigms).

**Calculator:** `least-squares-fit-calculator` (OLS β₀, β₁, SSE, R², residual SE), `soft-margin-svm-calculator` (hinge loss, objective, margin). **Sim:** `overfitting-lab-sim`.

**Drill question:** bio6-q-ml-foundations-and-methods-1 — five systems classified AI-only/ML/DL with paradigm and signal; p-030 flowchart branch.

## 3.4 Topic 2 — Omics and big data (high, 4 items)

**Exam items:** E2 (proteomics/omics data type), E4 (big data for protein-protein interaction studies), P03, P04 (polls, not rendered — no percentages to quote).

**What is tested:** omics families (genomics, proteomics, transcriptomics, epigenomics, metabolomics, metagenomics, pharmaco-genomics, multiomics); genomics success stories (human genome, SARS-CoV-2 phylogeny and spike variant map); integrating compound–gene–function–cell–disease data; heterogeneity and multimodality matter more than dataset size.

**Key formulas / constants:**
- Shannon entropy: H = −Σ pᵢ log₂ pᵢ (bits/base), max log₂4 = 2.
- Standard error: SE = σ/√n.
- Multiomics factorisation: p(V,P,M) = p(V)·p(P\|V)·p(M\|P), conditional independence given the cascade.
- MoleculeNet context: QM9 133,885 compounds; SAMPL 437,829 (zero exam coverage, context only).

**One-line anchor:** Biology is big data because it is heterogeneous and multi-scale, not because datasets are huge; volume alone adds little since no single layer explains a phenotype.

**Traps:** T4 (poll results never rendered), T6 (entropy units bits/base), T7 (don't flatten the omics families into one layer).

**Calculator:** none registered for this topic (§6 gap analysis). **Sim:** none.

**Drill question:** bio6-q-omics-and-big-data-3 — chain rule across three omics layers, Bayes update p(V\|M high) = 0.564 vs 0.40 prior; product-of-marginals trap (0.132 vs 0.186).

## 3.5 Topic 5 — Neural networks for biology (high, 4 items)

**Exam items:** E3 (neural nets for structure prediction), E7 (sequence pattern recognition), E12 (neural nets in ML), P07 (poll, rendered).

**What is tested:** MLP, CNN, RNN, graph convolutional network and autoencoder, each with input/hidden/output layers and a biological task; sequence pattern recognition; how neural nets help predict protein structures.

**Key formulas / constants:**
- MLP forward pass + softmax: pᵢ = e^{zᵢ}/Σe^{zⱼ}.
- CNN convolution: y = b + Σw x; parameter count N = K² + 1 per filter, shared across positions.
- Autoencoder reconstruction error: e = Σ(x − x̂)²; compression ratio ρ = n_latent/n_input.

**One-line anchor:** A deep network learns its own representation from raw sequences, so no hand-crafted residue or base features are needed; weight sharing keeps a CNN's parameter count fixed regardless of image size.

**Traps:** T6 (one-hot substitution costs 2 one-hot entries, not 1), T7 (don't confuse architecture with task).

**Calculator:** `attention-calculator` (used also by transformers). **Sim:** `overfitting-lab-sim`.

**Drill question:** bio6-q-neural-networks-for-biology-3 — CNN vs fully connected parameter counts (208 vs 40001), vertical-edge filter outputs 14 and 24 grey levels.

## 3.6 Topic 1 — AI in biology: from discovery to engineering (medium, 2 items)

**Exam items:** P01, P02 (polls, rendered). No ex-q item of its own — the framing thesis underpins all 16 exam items.

**What is tested:** biology as an extreme-scale information problem; DNA as a 3-billion-character codebase; the thesis that AI turns biology into an engineering discipline; the AI-in-Biosciences map (3 capabilities, 4 application domains, 7 PROTEIN embedding tasks).

**Key formulas / constants:**
- Genome information: H = log₂4 = 2 bits/base (uniform maximum); human genome 3×10⁹ bases, ~2% coding (6×10⁷ letters), 98% non-coding (2.94×10⁹ letters).
- Sequence space: N = 20^L for a peptide of L residues; E. coli K-12 chromosome 4.6×10⁶ bases.

**One-line anchor:** Discovery mode has no measurable objective (bottleneck = experimental throughput); engineering mode has a specification with measured objectives (bottleneck = model error + validation); AI makes the objective computable but never replaces the wet lab.

**Traps:** T1 (wrong question set), T2 (stem slides never stated — the 3-capability/4-domain map is on slides, not in ex-q items), T6 (units dropped on genome arithmetic).

**Calculator:** `genome-information-calculator` (computes H, total bits/bytes, coding bases/bits, collection size). **Sim:** none.

**Drill question:** bio6-q-ai-in-biology-framing-4 — 20^140 sequence space vs 10^80 atoms; AI must compress, propose, then test.

## 3.7 Topic 7 — Transformers and attention (medium, 2 items)

**Exam items:** E15 (role of attention in Transformers), P13 (why transformers suit protein sequences, poll rendered).

**What is tested:** 'Attention Is All You Need' encoder–decoder stack; embedding + positional encoding; multi-head attention / Add & Norm / feed-forward blocks; decoder cross-attention; role of attention in Transformers; why self-attention suits protein sequences.

**Key formulas / constants:**
- Scaled dot-product attention: softmax(QKᵀ/√dₖ)V, dₖ = d_model/h.
- Multi-head: concatenation of h heads; Var(q·k) = d_k, hence the 1/√dₖ factor.
- Positional encoding: fixed sinusoidal vector added element-wise; attention alone is permutation-equivariant.
- Training speed-up 12 h → 0.5 h on 8 GPUs; BLEU 28.4 / 41.8 (context).

**One-line anchor:** Self-attention lets every residue read every other position directly, so long-range contacts are represented in one layer without recurrence; all positions are computed in parallel.

**Traps:** T2 (positional encoding restores order — attention alone is permutation-equivariant), T6 (dₖ = d_model/h, not d_model).

**Calculator:** `attention-calculator` (scaled dot-product), `multi-head-attention-calculator`. **Sim:** none.

**Drill question:** bio6-q-transformers-and-attention-4 — Var(q·k) = d_k; d_k = 512/8 = 64; unscaled softmax saturates (e³² gap).

## 3.8 Topic 8 — Diffusion and generative models (medium, 1 item)

**Exam items:** E16 (conceptual: how a denoising diffusion model operates).

**What is tested:** forward noising from N(0,1) through noise levels; reverse generative steps back to X_0; RFdiffusion coupled to RoseTTAFold; four conditioning regimes (unconditional, oligomers, binders, motif scaffolding); how a denoising diffusion model operates.

**Key formulas / constants:**
- Forward diffusion: x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε.
- Reverse step: x_{t−1} = (1/√α_t)(x_t − β_t/√(1−ᾱ_t)·ε_θ) + σ_t·z.
- α_t = 1 − β_t; ᾱ_t = Π(1−β_s); σ_t = √β_t.
- Conditional variance of x_0 given x_t: (1−ᾱ_t)/ᾱ_t.

**One-line anchor:** The generative chain runs from pure noise X_T down to X_0; predicting the added noise ε (unit variance everywhere) is better conditioned than predicting x_0 (conditional variance blows up as ᾱ_t → 0).

**Traps:** Diffusion backwards trap (chain direction X_T → X_0), T6 (ᾱ_t is a product, exponentiate it).

**Calculator:** `forward-diffusion-calculator`, `reverse-diffusion-step-calculator`. **Sim:** none.

**Drill question:** bio6-q-diffusion-and-generative-models-4 — 3-level schedule, reverse steps with z values; deterministic z=0 gives x₁ = 0.9329 vs stochastic 1.0597.

## 3.9 Topic 9 — De novo design and therapeutics (low, 0 items)

**Exam items:** none (practice questions exist as bio6-q-de-novo-design-and-therapeutics-1..4, but no ex-q list item).

**What is tested:** 2024 Chemistry Nobel and RFdiffusion Nature paper; hybridoma vs Mimibinder (6 months vs 1 month); snakebite burden 1.8–2.7M envenomings/year; venom binders (SHRT 100%, LNG 100/100/60/80% at 1:10 and 1:5); pMHC design and CAR-T against melanoma; closed-loop RFdiffusion/ProteinMPNN/AF2 pipeline; DTU industry projects.

**Key formulas / constants:**
- Discovery speed-up: S = t_hybridoma / t_mimibinder.
- Binder excess ratio: R = n_binder / n_toxin.
- A375 growth: A(t) = A₀e^(t/τ).
- Hybridoma 6 mo vs mimibinder 1 mo; snakebite 1.8–2.7M/year; A375 untreated ~375–420% vs CAR-T ~55–65%.

**One-line anchor:** De novo design deletes the immunological bottlenecks (immunisation, hybridoma fusion) rather than speeding screening; screening is common to both routes.

**Traps:** T6 (ratio direction: '1:5 toxin:binder' = 5 binder per toxin), T2 (Nobel/RFdiffusion context not in ex-q list).

**Calculator:** none registered — hand calculation for all 4 questions (§6 gap analysis). **Sim:** `a375-kinetics-sim` (CAR-T confluence kinetics).

**Drill question:** bio6-q-de-novo-design-and-therapeutics-1 — S = 20-fold, 5472 h saved, 95% timeline deleted.

## 3.10 Topic 10 — Quantum computing, ethics and outlook (medium, 2 items)

**Exam items:** E10 (dataset bias discussion), P14 (ethics poll, not rendered); the quantum half has zero exam-list coverage.

**What is tested:** quantum platforms for biology; hybrid quantum-classical TENT-VAE for MHC peptides; outlook (AI-designed drugs, personalised medicine, digital cell twins, autonomous labs); 4 ethical/societal risks; dataset bias pitfall (E10).

**Key formulas / constants:**
- Qubit measurement: P(0) = |α|², P(1) = |β|², |α|² + |β|² = 1.
- Circuit success: P ≈ e^(−εD), ε = 1 − f₂.
- Qubit count >1000; coherence windows vs gate error.

**One-line anchor:** A qubit holds amplitudes, not values; one shot collapses to a random classical bit, so a quantum sampler shapes a distribution — it never measures binding affinity; NetMHCpan 4.2 and ELISA are classical.

**Traps:** T4 (P14 not rendered — no tallies), T6 (two-qubit fidelity f₂, not single-qubit).

**Calculator:** `circuit-success-probability-calculator`. **Sim:** `quantum-circuit-sim`.

**Drill question:** bio6-q-quantum-computing-ethics-and-outlook-2 — two devices compared by ε and coherence window; buy B (99.93% f₂).

---

<!-- ANCHOR:SEC4 -->

