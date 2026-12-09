# BIO6 — AI and big data in biology: expanded exam-prep guide

**Module:** BIO6 — AI and big data in biology (DTU 27020, Bioengineering / Polytechnical Foundation)
**Exam list:** List_exam_questions_BIO6.pdf (16 items, E1–E16) plus 14 live Vevox polls P01–P14
**Prepared:** 2026-12-09
**Scope:** This guide is built only from source files under `src/bio6/` — `module.json`, `topics.json`, `parts/exam.json`, `parts/source-items.json`, `parts/formulas-*.json`, `parts/practice-*.json`, `parts/examples-*.json`, `parts/theory-*.json`, `calculators/*.js`, and `sims/*.js`. Nothing under `src/` was modified.

---

## Contents

1. [Module overview & exam structure](#1-module-overview--exam-structure)
2. [How-to-use triage](#2-how-to-use-triage)
3. [Per-topic deep dives (all 10 topics)](#3-per-topic-deep-dives-all-10-topics)
4. [Per-practice-question deep dives (all 40 questions)](#4-per-practice-question-deep-dives-all-40-questions)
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
- `List_exam_questions_BIO6.pdf` — BIO6 exam-question list (16 questions; historically mis-filed under a BIO5 filename and header — see trap T1)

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

<!-- ANCHOR:END_OF_SECTION_1 -->
