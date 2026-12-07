# BIO6 — exam analysis

Source: `.work/txt/List_exam_questions_BIO5.txt` (16 items, read in full) + `docs/modules/_work/bio6/digest-1.md`, `digest-2.md`. The list's header warns the real exam questions are not word-for-word the same — it shows only which aspects can be tested. Kinds: MC = multiple-choice (no option sets printed), C = conceptual, D = discussion.

## Exam-question list

| # | kind | concepts | what it asks |
|---|---|---|---|
| 1 | MC | AlphaFold; structure prediction | AlphaFold's breakthrough area |
| 2 | MC | proteomics; omics/big data | which proteomics data type needs AI + big data |
| 3 | C | neural networks; structure prediction | how neural networks help predict protein structures |
| 4 | C | big data; protein–protein interaction | why big data is crucial for PPI studies |
| 5 | MC | structure databases (PDB/AFDB) | which database retrieves protein structures for AI modelling |
| 6 | MC | folding challenge; search space | the main challenge of folding that AI targets |
| 7 | MC | deep learning; sequence pattern recognition | the feature deep models leverage for sequence pattern recognition |
| 8 | MC | AI ⊃ ML ⊃ DL taxonomy | best statement of the AI/ML/DL relationship |
| 9 | C | transfer learning; fine-tuning | the main advantage of transfer learning for protein prediction |
| 10 | D | dataset bias; generalisation; ethics | pitfall of training on databases biased to well-studied proteins |
| 11 | MC | supervised/unsupervised/RL | which statement differentiates the three learning paradigms |
| 12 | MC | neural networks | best description of neural networks within ML |
| 13 | MC | overfitting | best description of the overfitting phenomenon |
| 14 | C | train/val/test split; cross-validation | why data are split into train, validation and test sets |
| 15 | C | attention; Transformers | the role of attention in Transformers |
| 16 | C | diffusion; denoising; generative models | how a denoising diffusion model operates |

Kinds: 9 MC, 6 C, 1 D.

## Exercise sheet

**No exercise sheet exists for BIO6.** The exam list refers to "the exercises", but the workspace holds `Exercises_BIO1/BIO2/BIO3/BIO5_Microbiology_Autumn2026` only — no BIO6 file in any form, so worked examples must be derived from the exam list's skills plus the lecture material. The only quiz-format items are 14 live Vevox polls in the slides (session 118-309-615), listed in slide order as BIO6-P01…P14; they are **not** an exercise sheet, carry no printed answer key, and **none asks for a computed quantity** (all 14 are recall/recognition; 11 four-option, 3 open).

| id | question (short) | concepts |
|---|---|---|
| P01 (s-01) | How is AI/ML used in your own scientific domain? | AI in biology, applications |
| P02 (s-01) | How is Bio AI relevant to your field? | AI in biology |
| P03 (s-04) | Biology is "big data" not only because of dataset size but because… | big data heterogeneity, omics |
| P04 (s-04) | Why does combining genomics, proteomics and imaging improve disease modelling? | multiomics, omics |
| P05 (s-04/s-05) | Biological systems are harder to model than engineered ones because… | stochasticity across scales |
| P06 (s-06/s-07) | Model performs poorly on new experimental data — which explanation fits? | overfitting, generalisation |
| P07 (s-07) | Why are deep neural networks useful for sequences and structures? | neural networks, sequence/structure data |
| P08 (s-07) | From an optimisation view, supervised learning is… | learning paradigms, objective = prediction error |
| P09 (s-07/s-08) | Why is biology hard for AI? | noise, few labels, cost, high dimensionality, physics constraints |
| P10 (s-11) | Protein structure prediction was historically hard because… | folding, non-local atomic interactions, search space |
| P11 (s-11/s-12) | AlphaFold's success suggests that… | AlphaFold, statistical learning captures implicit physics |
| P12 (s-12) | Knowing a protein's 3D structure most directly enables… | structure → rational design of binding-interface molecules |
| P13 (s-12) | Transformers suit protein sequences because they… | attention, Transformers, distant positions |
| P14 (s-19) | What ethical challenges does AI in Bio pose? | ethics, privacy, bias in medical AI, accessibility, bio-weapon risk |

## Concept frequency

Count = items read above (E1–E16 exam, P01–P14 poll); the item list is the evidence. 30 items read; 39 concept mentions across 23 concepts.

| concept | items | n |
|---|---|---|
| structure prediction / AlphaFold | E1,E3,P11 | 3 |
| neural networks | E3,E12,P07 | 3 |
| omics taxonomy / proteomics | E2,P03,P04 | 3 |
| big data in biology (heterogeneity) | E4,P03,P04 | 3 |
| folding challenge / search space | E6,P10 | 2 |
| overfitting / generalisation | E13,P06 | 2 |
| learning paradigms (sup/unsup/RL) | E11,P08 | 2 |
| attention / Transformers | E15,P13 | 2 |
| sequence/structure pattern recognition | E7,P07 | 2 |
| AI in biology framing / applications | P01,P02 | 2 |
| why biology is hard for AI | P05,P09 | 2 |
| dataset bias / bias in medical AI | E10,P14 | 2 |
| AI ⊃ ML ⊃ DL taxonomy | E8 | 1 |
| transfer learning / fine-tuning | E9 | 1 |
| train/val/test split, cross-validation | E14 | 1 |
| structure databases (PDB/AFDB) | E5 | 1 |
| denoising diffusion / generative models | E16 | 1 |
| protein–protein interaction networks | E4 | 1 |
| multiomics / multimodal integration | P04 | 1 |
| supervised learning as optimisation | P08 | 1 |
| statistical learning captures implicit physics | P11 | 1 |
| structure → rational design | P12 | 1 |
| AI ethics / societal risks | P14 | 1 |

## Skills demanded

| skill | items | n |
|---|---|---|
| recall / recognise a definition or name | E1,E2,E5,E6,E7,E8,E11,E12,E13 | 9 |
| explain a mechanism or give a reason | E3,E4,E9,E10,E14,E15,E16 | 7 |
| compare two systems or taxonomies | E8,E11 | 2 |
| interpret a graph, calculate, estimate order of magnitude, derive | none in the list | 0 |

The list is dominated by recall and short justification (16/16); polls add the same two skills. Every number the module teaches is read off a slide — GDT ≈34/41/34/30/30/41/57/87 for CASP7–CASP14, QM9 133,885 and SAMPL 437,829 compounds, survival 100/100/60/80 %, >1000 qubits, ~200 million predicted proteins, Transformer training 12 h on 8 GPUs → 0.5 h and 28.4/41.8 BLEU — and the list never asks for arithmetic on them.

## Gaps and cautions

- No exercise sheet for BIO6 exists although the exam list's preamble points to "the exercises"; the website must supply its own worked examples and answer keys, built from the exam list's skills plus the lecture material.
- The list file is named `List_exam_questions_BIO5.txt` and headed "BIO 05 - AI and big data in biology" while the module is BIO6 / M06 — a collision with the real BIO5 (Microbiology) material; easy to wire the wrong question set in.
- No option sets are printed for any of the 9 MC stems and no poll has a printed answer key, so option-level marking is ambiguous; website exercises must supply options plus keys.
- Every Vevox results slide renders percentages as `###%` / `##.##%` and the p-064/p-066 polls show 0 % on all options, so no audience key exists — only the lecturer's stated intent survives. P09 "Why is biology hard for AI?" has an empty results body, so it is ungradable as printed.
- E2, E5, E7 and E10 name a target ("which proteomics data type", "which database", "which feature", "what pitfall") the slides never state in that form; nearest anchors are the omics hub (s-02), the AlphaFold DB screenshot (s-11), the one-hot/continuous encoding panel (s-06) and the 10 deep-learning tips (s-08), so answers are inferred.
- No list item is a graph-reading or calculation item although the module's most exam-ready quantitative evidence is graphical (CASP GDT bar chart, underfit/good-fit/overfit scatter, learning-rate and early-stopping curves, A375 confluence time course); drill reading these anyway.
- Zero exam-list coverage for de novo design/RFdiffusion (E16 generic only), MoleculeNet benchmarks, AlphaGenome (28 January 2026), quantum computing (>1000 qubits), the hybrid peptide pipeline (106,970 ligands), CAR-T and snakebite antitoxin (6 months → 1 month), the codon table (64 codons, 3 STOP), pLDDT/PAE and the industry projects — lower priority than the 23 concepts above.
- CASP/GDT values are gridline reads (34, 41, 30, 57, 87 approximate) and BLEU/training-time numbers come from a paper abstract only — quote as approximate and attributed. p-031/p-032 duplicate one slide and the p-024/p-025 poll results never render, so no "the audience answered X" claim is supportable.
