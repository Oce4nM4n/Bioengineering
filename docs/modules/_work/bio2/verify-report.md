# BIO2 — verification report

## Verdict

**Errors found that must be fixed.** The module's structure is sound: all 10 topics carry theory, ≥2 formula cards, 3 worked examples and ≥3 practice questions, all 46 exam/exercise items map onto a topic, and all 8 interactives are attached to the right topic with the right equations. But 69 errors were already found topic-by-topic (all re-listed below, none dropped), and 14 further module-level errors were found here — mostly a priority that contradicts its own evidence, calculators that contradict their own topic's tables, and a systematic habit of citing exam item numbers that the exam list does not print.

## Errors

### Module level

1. **src/bio2/topics.json — pcr-sequencing `priority: high`** — its evidence names only Q5 and Q6 (2 of 23; no exercise item), and module.json's own priorityNotes put PCR (Q5) and sequencing (Q6) in the "asked by exactly one item each" tier. Correct: `medium`, and rewrite the evidence line ("2 of 23, no exercise item; Q5 asks for a PCR calculation, so the site must supply worked PCR maths").
2. **src/bio2/topics.json — dna-editing-tools `priority: medium`** — evidence is "Q17 … is the only exam item", yet applied-biotech (0 exam items) is `low` and gene-regulation (3 items) is `medium`. module.json says "the tiers are read straight off that concept-frequency count with no extra weighting". Correct: `low`, or state the weighting rule that keeps it at medium.
3. **All theory pages' "What the examiner asks" notes** — the exam list prints no item numbers (exam-analysis: "the list prints no numbers, labels are mine"), yet pages assert "Q2, Q3, Q7 and Q8", "Q9 … Q11", "Q4", "Q5/Q6". Worse, the mappings are wrong where checked: central-dogma's Q3 is not information-flow direction; chromatin's printed "Question 4" is information content of DNA (p-58), not compaction; pcr's printed "Question 6" is information content (p-24), not sequencing. Correct: identify every exam item by content ("the item asking how DNA is compacted"), and keep the analysis's A1–A6/Q1–Q17 labels only as "exam-list label".
4. **src/bio2/calculators/03-information-budget.js** — layer formula uses log2(20) = 4.32 bits/aa and 2 bits per metabolome species, contradicting the module's own rule and table: proteome 2300×(300×5+19) = 3.49e6 bits = 0.44 MB, metabolome 100×(7+20) = 2700 bits, total 1.63e7 bits = 2.04 MB, DNA 56.4 %. The calculator prints 0.38 MB, 2200 bits, 1.98e6 B, 58 %. Correct: use 5 bits/aa (2⁵ ≥ 20) and the theory's metabolome convention, or state the difference.
5. **src/bio2/calculators/01-codon.js, notes** — "the 3.1 billion bases of the human genome is only 2^(3.1×10^9) sequences" is wrong by a factor 2 in the exponent: 4^(3.1×10^9) = 2^(6.2×10^9).
6. **01-codon.js `I = n*log2(A)` (2 bits per nucleotide) vs 03-information-budget.js `Gbytes = Nbp/4` (2 bits per base pair)** — the same genome length entered in both calculators gives 775 MB vs 1.575 GB. Correct: label one single-stranded and one duplex, or use one convention.
7. **01-codon.js constants `N_stop: 3`, `g_stop: 3`** are global, so the two-base-code case yields N_sense = 32−3 = 29 and N_DNA = G×3, which are meaningless for a code with one stop. Correct: apply stops only when the code is the standard one.
8. **src/bio2/sims/01-fidelity.js, observations** — "Cooling from 298 K to 200 K sharpens the equilibrium curve by only about 1.5-fold" is wrong: at ΔG = 0.1 eV, 49:1 (298 K) → 332:1 (200 K), i.e. 6.7-fold.
9. **01-fidelity.js, observations** — "Raising k_off from 10⁻⁶ to 10⁻⁵ … costs eight orders of magnitude of accuracy" is wrong: D₁ = k_pep/k_off falls 10⁸ → 10⁷, so D falls 10¹² → 10¹¹, one order.
10. **01-fidelity.js, `max(P_err,eq , P_err)`** — thermodynamic selection and the check-points are sequential filters on the same events, so the paid error rate is the product P_eq,eq × P_kin (smaller than either); max() is a conservative bound, and "only as good as its weakest link" applies to the two kinetic checkpoints D₁·D₂, not to the equilibrium bias combined with them. Label max() as a bound or multiply.
11. **src/bio2/sims/02-compaction.js** — 250 bp per nucleosome, giving 2.35e7 nucleosomes for 2 m of DNA; the topic's own example 2 uses the 200-bp repeat (147 wrapped + 53 linker), giving 2.94e7. A 25 % discrepancy in a headline number. Reconcile to one convention (or offer both).
12. **src/bio2/sims/03-operon-state.js, model** — asserts "the operator is occupied iff L = 0" with no warning, although slides p-45/p-46 print L = 0 next to "lactose present" (see gene-regulation error 1). Add the same caveat.
13. **src/bio2/sims/04-specificity.js vs parts/practice-dna-editing-tools.json q4** — the sim uses p = 4^-(n_g+n_PAM) = 4⁻²² = 5.7e-14 (matching the card and the lecture), the practice question uses 4⁻²¹ = 2.27e-13 (wrong). Same topic, two answers. Fix q4 to 4⁻²².
14. **Module-wide genome size** — 6.3 Gbp (information-content-of-cell, chromatin, exam sheet) vs 3.0/3.1 Gbp (pcr-sequencing, dna-editing-tools), with no note reconciling haploid/diploid/telomere. Add one sentence on each page that uses a human genome size. (5.4×10⁹ bp labelled "haploid" in dna-editing q4 is separately wrong — see that topic.)
15. **ORF length convention** — reading-frames theory table (30 aa = 90 nt, stop excluded) vs its own formula card and both calculators (L_ORF = 3(n+1) = 93 nt) vs applied-biotech card (63 bp inclusive). One convention module-wide: 30 aa = 30 codons = 90 nt coding, 29 internal codons, 93 nt including the stop.
16. **Exercise item B06 is answered with the wrong sequence** — the theory worked example, the formula card and the orf-finder calculator all use the digest-2 sequence (108 nt, ORF 31 aa + 7 aa). The printed sheet is 112 nt (40+40+32) with a 32-aa ORF; exam-analysis says "Reproduce the printed sheet and hand-check". The reverse-complement 13-aa ORF the analysis flags is not shown for the sheet sequence.
17. **Exam-facing practice is almost entirely numeric** while the exam list has 17 qualitative items (Q1–Q17) and 15 "explain a mechanism" items, and 2 recall/define items (Q1, Q10). No practice item is a plain recall/define question; mechanism items are thin. Add at least one recall item per topic and one concept-only item for Q16, Q13, Q15, Q17.

### central-dogma (theory-central-dogma.json / formulas / examples / practice)

18. `bio2-e-central-dogma-3` step 6 — E_RNA = 920; an RNA copy of one strand is 4.6×10⁶ nt → E_RNA = 460 (920 would need both strands). Also split "9.2×10⁶ nucleotides" from "9.2×10⁶ bits" (4.6e6 bp × 2 bits).
19. theory "how fast, and how accurate" — "Copying the E. coli genome takes 4.40 min" contradicts the module's own example 3 (1955 s ≈ 33 min at 400 nm/s) and the slide's ≈40 min. Correct: ≈33 min at 400 nm/s (real C period ≈ 40 min); label "4.40 min" as the slide's printed value.
20. Same block — "≈400 nm/s (375 mph)" states two speeds as one: 400 nm/s is the real fork (8.9×10⁻⁷ mph); 375 mph is the analogy truck.
21. Same block — "one error only once every 170 km" contradicts the module's 1:10⁹ (170 km ⇒ ≈1 error per 6×10⁵ nt ⇒ 2.4 errors per genome, not 0.005). Drop it or mark the analogy non-quantitative.
22. Same block, "What the examiner asks" — "Four of the 23 exam items … (Q2, Q3, Q7, Q8)" and that content are unsupported by the notes; cite the source or delete.
23. Same block, "Classic mistakes" 4th bullet + `bio2-f-central-dogma-codon-count` "recognise" — "the slide body prints 4³ = 64 = 4 × 4 × 4"; the body prints 4³ = 64, the caption prints "4³ = 16" (the slide's typo). Correct statement as in genetic-code.
24. `bio2-e-central-dogma-3` step 2 — "each fork must run several polymerases at once"; 1176 bp/s ÷ 1000 nt/s = 1.18 supports about two cores, one per strand.
25. `bio2-e-central-dogma-3` verification bullet 2 — "matches the ~40 min E. coli generation time"; 40 min is the C (replication) period, doubling time ≈ 20 min.
26. `bio2-e-central-dogma-2` part c — "the 2400-nt RNA keeps a 45 % GC content"; only the full 6000-nt strand has exactly 2700 G+C. Say "representative window / on average".
27. formulas notation — N means "distinct sequences" in one card and "nucleotides in the duplex" in another; the codon-count card defines n and L for the same length while the formula reads I = 2n bits. Use N_seq/N_nt and I = 2L bits (L in bp).

### chromatin-epigenetics

28. theory "Deeper: the charge on the DNA" — σ = e/0.32 nm ≈ 5×10⁻¹⁰ C m⁻¹ and "about 1 nC per human cell" miss a factor 2: a base pair carries two phosphates, σ = 2e/0.32 nm ≈ 1.0×10⁻⁹ C m⁻¹ (9.4×10⁻¹⁰ at the 0.34 nm rise), 6.3×10⁹ bp = 1.26×10¹⁰ nt → Q ≈ 2 nC. The premise ("one phosphate per nucleotide") forces it.
29. theory opening — "The attraction neutralizes **much** of the negative charge" overstates it; the module's own numbers give 4.0 % (example 3) and 6.0 % (practice 4). The bulk is neutralized by counterions and salt screening, not by the tails.
30. theory note "What the examiner asks" — "Q4 asks how DNA is compacted" is wrong: printed "Question 4" = quantifies the information content of DNA (p-58); compaction is the in-class poll (p-39/40); epigenetic modifications = p-57.
31. `bio2-e-chromatin-epigenetics-2` alternatives — "1.06×10⁵ bp of linker / 53 bp = 2000 linker stretches" is wrong: linker = 5.3×10⁴ bp → 1000 stretches (999 internal).
32. theory acetylation equation + `bio2-q-chromatin-epigenetics-2` answer — "Deacetylated histone + NAD⁺ + Acetyl-CoA" is the slide's scheme but wrong as chemistry: HDAC consumes NAD⁺ → NADH + acetyl-CoA + deacetylated histone. (Slide is the origin.)

### translation-proofreading

33. theory list "The 20 amino acids, grouped by four chemical properties" lists only 16 (Gly, Met, Cys, Pro absent; Phe and His twice). Complete it or say "16 of the 20; Gly, Met, Cys, Pro omitted" — the slide's per-entry names are illegible, so this is a reconstruction, not slide content.
34. theory "It is the same trade-off…" — "DNA replication runs at 1000 nt/s with one error per 170 km": neither number is in the notes and the pair is inconsistent (at 1:10⁹ and 1000 nt/s ⇒ ≈1 error per 0.34 m).
35. `bio2-e-translation-proofreading-1` commonMistakes[2] — "k_B T changes 0.0257 → 0.0267 eV, a 4 % shift in the ratio": 4 % is the k_B T shift; the ratio goes 845 → 1.11×10³ (×1.31).
36. theory note "What the examiner asks" — "Q9 … and Q11 … are 2 of 23 exam items" unsupported (no exam-item list in the notes). Drop the numbering or cite the exam.
37. theory "Deeper" — the verbatim quotation ending "like a 'defect in a crystal'" is not in the notes (only the paraphrase about a high-energy intermediate). Re-quote or mark as paraphrase.
38. `bio2-e-translation-proofreading-2` commonMistakes[0] and `bio2-q-translation-proofreading-4` solutionSteps[2] — "adding loses five orders of magnitude": 1.9e-4/4.0e-9 = 4.8e4 and 2.25e-4/5.0e-9 = 4.5e4, i.e. ~4.7 orders.
39. `bio2-e-translation-proofreading-1` alternatives[0] — "10^2.93 = 851" vs log10(845) = 2.9263 ⇒ 10^2.93 ≈ 851; state 845 (or 8.5×10²).

### genetic-code

40. theory "The genetic code is the dictionary…" — "so a one-to-one code is impossible" contradicts the slide, which presents both schemes. Correct: one codon per amino acid is possible (4³ = 64 ≥ 21); what is impossible is 64 distinct meanings.
41. theory "The same counting in bits" — "the exercise sheet's 2⁴ = 32 is a typo" is unsupported: the printed exponent is illegible (probably 5; ex2 p-3 prints 2⁵ = 32 correctly).
42. theory note "What the examiner asks" — "Exam Question 1 / Exam Question 3": the notes record slide/exercise call-outs, not exam items. Cite as slide/exercise Questions 1 and 3.
43. `bio2-f-genetic-code-codon-space` workedExample step 3 — "leaving 12 slots spare" with the card's own N_aa = 21 must be 32 − 21 = 11.
44. `bio2-e-genetic-code-2` step 4 / answer (d) — the stated mechanism (3.05⁸ × 3 = 2.25×10⁴) does not give 7.04×10⁵. Correct: 4²⁷/20⁸ = (64/20)⁸ × 64 = 3.2⁸ × 64 = 7.0369×10⁵.
45. `bio2-q-genetic-code-4` (b) — the two causes do not partition 96.96 % (35.1 + 95.3 = 130.4 %). Correct: 35.1 % internal stop + 61.9 % (no internal stop AND no terminal stop) = 96.96 %; and "35.0 %" → 35.1 %.
46. `bio2-q-genetic-code-4` (c) — "the average is taken over peptides weighted by their codon counts" is wrong: (61⁹ × 3)/20⁹ = 6.85×10⁴ is the plain mean over the 20⁹ peptides; 4³⁰/3 = 3.84×10¹⁷ must still be screened.
47. `bio2-f-genetic-code-sequence-space` — "n = log₂ N is the information content in bits" conflates length with bits; log₂ N is the bit count and equals the length only for A = 2.
48. Terminology ("What degeneracy actually looks like", Q1(d), Q2) — "43 surplus synonymous codons" counts the two extra stops; redundant sense synonyms are 61 − 20 = 41 (43/64 = 67 % is the share of slots beyond one per required meaning, and must be labelled that way).

### reading-frames-orfs

49. `bio2-e-reading-frames-orfs-3` commonMistakes[1] — "a 60-residue ORF has 59 internal codons and 63 nucleotides": 60 residues = 60 codons = 180 nt, 183 with the stop; 63 is neither.
50. theory table "Protein length / ORF length" (30 aa → 90 nt, 300 aa → 900 nt) vs `bio2-f-reading-frames-orfs-orf-length-and-frames` (L_ORF = 3(n+1) ⇒ 93 nt, 903 nt) — two incompatible conventions in one topic; the theory numbers are the sheet's "90 nt = 30 aa" framing, not an ORF length.
51. theory p + `bio2-f-…-orf-probability` answer ("every long ORF found in a genome is real") + `bio2-q-reading-frames-orfs-4` (b) — overclaim, and it contradicts the same files ("An ORF is a candidate gene, not a gene"). Correct: a 300-aa ORF in a 4 Mbp genome has E = 3.4×10⁻³, so length is strong evidence but gene status still needs expression/translation evidence (RNA-seq, RBS/promoter, mass spec).
52. `bio2-q-reading-frames-orfs-2` solutionSteps[3] — "falls by a factor of about 37": exact factor (61/64)^-74 = 34.9 (≈35); 37 comes from dividing rounded values.
53. `bio2-f-…-orf-probability` and `-orf-length-and-frames` unit fields — "molecules" is wrong everywhere: n → aa, L_ORF → nt, "3" → nt per codon, L_genome → bp; and the summary/question say "a codon position" while E = 2·L_genome·P counts base-pair positions (all three frames).
54. theory frame-table caption (p-34) — "frames 2 and 3 are the same 21 bases shifted" but each row lists 6 codons = 18 bases; on all 21 bases frame 2 continues GGA and frame 3 GAA.
55. theory figure caption — "a red ATG and an underline mark the ORF" describes the slide, not the inline SVG (no red element, no underline). Fix the caption or the figure.
56. theory closing "Carry forward" — "Question 4's information budget" framed as pattern-search; ex2 p-3–p-5 show Q4 is an information-content calculation (bytes, ribosome counts), with no frame/ORF searching.
57. `bio2-e-reading-frames-orfs-3` verification[1] — "reproduces the published exercise-sheet values P(30) = 1.8×10⁻⁴ and E = 1.5×10³": the sheet prints only the setup; these are the module's own (correct) values.

### information-content-of-cell

58. theory "Deeper: storing and erasing bits" — "erases 2 bits — about 9× the Landauer floor": 7×10⁻²⁰ J ÷ (2 k_B T ln2 = 5.7×10⁻²¹ J) = ≈12×, i.e. about one order of magnitude (what the slide says). The 9× drops ln2.
59. Same block — "k_B ≈ RT ≈ 4×10⁻²¹ J" is dimensionally wrong: k_B = 1.38×10⁻²³ J/K, RT = 2.5×10³ J/mol. Correct: k_B T ≈ 4.1×10⁻²¹ J at 300 K. (The slide's own glyph is a missing-glyph box, so do not paraphrase it.)
60. Same block — "DNA erasure costs the entropy of cleaving one nucleotide monophosphate, ~7×10⁻²⁰ J": 7×10⁻²⁰ J is an energy; entropy is J/K.
61. `bio2-e-information-content-of-cell-1` verification[3] — "the metabolome (7.25×10³ bits) is four orders of magnitude below the genome (1.0×10⁷ bits)": 1.0e7 ÷ 7.25e3 = 1.4×10³, three orders.
62. `bio2-e-information-content-of-cell-1` commonMistakes[1] — "the proteome becomes ~3 million × 1750 bits ≈ 560 MB": 3×10⁶ × 1750 = 5.25e9 bits = 6.56×10⁸ B ≈ 656 MB; 560 MB is the 300-aa figure, and 3 million molecules is not a given of this example.
63. `bio2-e-information-content-of-cell-3` verification[2] — "5550 bits … under 2 bytes per species": 37 bits ≈ 4.6 bytes per species; 5550 bits = 694 bytes.
64. theory table caption + `bio2-f-…-layer-bits` answer — "proteome 0.44 MB (22 %)": 3.4937e6 ÷ 1.63e7 = 21.4 % (≈21 %); 22 % comes from rounding 0.44/2.04. (DNA 56.4 %, transcriptome 22.1 % are right.)
65. `bio2-e-information-content-of-cell-2` step 6 — "beats the SSD by nine orders of magnitude per volume": the step's own numbers give 5.7×10⁸ (≈10^8.8). Say "nearly nine orders".
66. `bio2-q-information-content-of-cell-3` — formulaIds include `…-copy-number-concentration` but the question has no concentration part; drop the link.

### gene-regulation

67. `bio2-f-gene-regulation-lac-operon-and-gate` and `-lac-operon-output` (variables L, G) — the pages assert "L = 0 means no lactose", but slides p-45 ("Lactose present", G = ?, L = 0) and p-46 ("Low Glucose, lactose present", G = 0, L = 0) print L = 0. Correct: L = 0 reliably marks no lactose only on p-44 (L > 0 on p-47); on p-45/p-46 the page must say the slide titles are being used, not the printed L value.
68. theory "In eukaryotes, transcription initiation is a recruitment problem" + `bio2-e-gene-regulation-3` step 5/answer (c) + `bio2-q-gene-regulation-4` answer (d) — the answer to the slide's own p-51 question uses "protein–protein contact, through mediator and DNA looping"; p-51's printed labels give no such mechanism. Correct: "the enhancer-bound TF attracts the general transcription factors, which recruit RNA polymerase II"; mark mediator/looping as background beyond the lecture.
69. `bio2-e-gene-regulation-3` steps 3–4 and answer (b) — "24,000 target promoter binding events, that is 6 per TF protein" contradicts the same example's "a molecule occupies one binding site": at most 6 distinct promoters can be occupied at one time. Correct: 4,000 × 6 = 24,000 possible binding events over ≤6 distinct promoters; the per-protein figure is 6 candidate targets (the sibling q4 caps correctly at 40,000).
70. theory six-stage eukaryote table, Stage column — the labels (1,2 under transcription; 3,4 after transcription; 5 during translation; 6 after transcription) contradict the slide's printed grouping (1 under transcription, 2 after transcription, 3–5 during translation, 6 after translation). Drop the column or label it as the page's own reading.
71. theory "why genes cluster into operons" — "The poll printed 80.88% on all four options, **a widget artefact**": the notes support only the identical values and leave the artefact *suspected*. Say "suspected rendering artefact".

### pcr-sequencing

72. `bio2-q-pcr-sequencing-4` step 4 and answer (a) — shortfall factor 2.78 → 2.77 ((2/1.92)^25 = 2.7747; 1.34218e9/4.83716e8 = 2.7746).
73. `bio2-e-pcr-sequencing-2` `recognise` — garbled sentence ("At least, how many cycles must and a threshold copy number are the triggers…"). Rewrite: the trigger is the target copy number plus "how many cycles must the machine run", then solve N_t = N_0(1+E)^n for n and round up.
74. theory first `p` block — "the slide lists disease diagnosis, forensics and archaeology as uses", "its key message is that PCR shows whether a particular sequence is present", "the slide underlines *thermophilic*" are unsupported by s-03 p-16, which records only the mechanism, the 1993 Nobel attribution and the copy digits 2 and 4. Keep only what the notes support.
75. theory note "What the examiner asks" — "Q5 — PCR / Q6 — sequencing" unsupported and in conflict with the one printed call-out, "Question 6" = information content (p-24). Identify by content; propagate to `formulas-pcr-sequencing.json` `whenToUse` ("exam Q5") and practice q1/q3 notes ("Exam Q5 skill", "Exam Q6 skill").
76. theory `p` block on the cost collapse — "the genome-size chart on the next slide": the chart is on the information-content slide (BIO2 p-24), seven slides later.
77. `bio2-f-pcr-sequencing-amplification` commonMistakes[1] — "about 5-fold fewer than 1.07×10⁹": the ratio is 4.66 (4.7 in practice q2); use 4.7.
78. theory list "One cycle, three steps" — the list has five bullets, two of which are not steps. Retitle or split.

### dna-editing-tools

79. `bio2-f-dna-editing-tools-crispr-guide-specificity` commonMistakes[3] — "only the first PAM base is random, so the strict count is 4⁻²¹": in NGG two positions are fixed, so p = 4⁻²² = 2⁻⁴⁴ = 5.68e-14 — the lecture value, and what the card's equation, n_PAM and worked example use. The bullet contradicts its own card.
80. `bio2-q-dna-editing-tools-4` part (c) and the question wording "In NGG only the first PAM base is random (p = 4^{-(n_g+1)})" — same wrong premise. Correct: p = 4⁻²² = 5.68e-14; N = 5.4e9 × 5.68e-14 = 3.07e-4 sites; factor over (b) = 1, not 4.
81. `bio2-q-dna-editing-tools-4` part (d) — "n_g = 31 nt if the PAM is counted as 2 free bases and 32 nt if only 1 PAM base is free": NGG always specifies two positions, so only n_g = 31 is defensible. (Rest of (d) is right: p_max = 1.85e-20, n_total ≥ 32.78 → 33, 4⁻³³ = 1.36e-20 → 7.3e-11 sites.)
82. `bio2-q-dna-editing-tools-4` answer (b) — 5.4×10⁹ bp called "per haploid genome"; the module's own example and formula card use 3.1×10⁹ bp for the haploid human genome, so 5.4e9 is diploid-scale. (Arithmetic with 5.4e9 is right.)
83. `bio2-e-dna-editing-tools-1` step (b) and answer — "about a 15 % chance of one internal BamHI site": P(≥1) = 1 − (1 − 1/4096)^594 = 0.135, ≈13.5 %. The module uses the Poisson form in q2 (900 bp → 0.20), so the two files disagree in method; use one.

### applied-biotech

84. `bio2-e-applied-biotech-1` alternatives[0] — "ln[3/(4096 x 2 L N_max)]/ln(61/64)" with L = 4×10⁶, N_max = 1.0×10⁻³ gives 481.4, not the 324.60 quoted in the same sentence (2L is on the wrong side). Correct: ln[N_max·4096/(3·2L)]/ln(61/64) = 324.60.
85. `bio2-q-applied-biotech-2` answer and solutionSteps[1] — "280138 is the participant count and 167-685-738 the session ID" attached to both polls. Correct: gene-editing poll = 280138 participants, ID 167-685-738; GMO poll = ID 187-685-738, participant count not printed.
86. `bio2-q-applied-biotech-2` part (i) — "the drawn red vote bars differ in length": s-15 p-85 records the GMO vote-count bars as "all short and of nearly equal length" and the answer bars equally weighted; the unequal fills belong to the gene-editing slide (p-77), which part (ii) already describes correctly.
87. theory "Classic mistakes" bullet 1 — same over-reach: the unequal-fill observation belongs to the gene-editing poll (89.89 % on all four options); the GMO poll prints 86.00 % on all three options with nearly equal red bars. Keep both, attributed correctly.
88. theory `quote` block "Speaker notes, slide bio2 p-89" — not verbatim ("can often combined to produce complex outputs", no "be") and the line sits outside the slide frame. Quote as the course-notes line with the garble marked, not as slide speaker notes.

## Checks passed

- **Structure.** All 10 topics carry a theory part, 2–3 formula cards, 3 worked examples and 3–4 practice questions (topics.json); `node scripts/check-part.js` reports OK for all part files (per chromatin report).
- **Exam coverage.** All 23 exam items map to a topic: A1/A2/A4/Q10 → genetic-code; A3 → reading-frames-orfs (+information-content); A5/A6 → information-content-of-cell; Q1–Q3, Q7, Q8 → central-dogma; Q4/Q15 → chromatin-epigenetics; Q5/Q6 → pcr-sequencing; Q9/Q11 → translation-proofreading; Q12–Q14 → gene-regulation; Q16 → information-content-of-cell; Q17 → dna-editing-tools. All 23 exercise items map too (B01/1a, B07–B09 → genetic-code; B02–B06 → reading-frames-orfs; B10–B13 → information-content-of-cell + chromatin; B14–B18, 4aD, 4dD, 4f, 4g → information-content-of-cell). The exam-analysis's "PCR maths has no exercise backing" is answered: pcr-sequencing supplies the worked maths, a practice set and a calculator.
- **Priorities supported** for genetic-code (9 distinct items), reading-frames-orfs (6: A3, B02–B06) and information-content-of-cell (largest cluster); applied-biotech `low` is correct (0 items).
- **Interactives — all attached to the right topic** (topics.json calculatorIds/simIds match each file's topicIds) and using that topic's formula-card equations: orf-finder-chance (P = (1/64)(61/64)^(n-1)(3/64), E = 2·L_genome·P, L_ORF = 3(n+1)); cell-information-budget (I = n(ℓ log₂q + ⌈log₂C_max⌉), G = N_bp/4, ρ = bytes/(V·10⁹), N_rib = Nℓ/(rt)); proofreading-fidelity (P_err,eq = 1/(1+e^{ΔG/k_BT}), P_err = (k_off/k_pep)(k_c/k_cat), D = (k_pep/k_off)(k_cat/k_c)); dna-compaction (C = L/d_nucleus, F = (d_cell/d_nucleus)³, 2 bits/bp); lac-operon-state (1_High = 1_{L>0}·1_{G=0}, Off/Low/High, level 0/0.1/1 a.u.); recognition-specificity (p = 4^{-(n_g+n_PAM)}, E = L·p·n_guides, E_enz = L/4^n_enz); pcr-amplification (N_n = N_0(1+E)^n, n = ln(N_t/N_0)/ln(1+E), m = N_n·L_amp·660/N_A); seqspace-codon (N = A^n, k_min = ⌈log_A N_aa⌉, N_DNA = G·g_stop).
- **Notation cross-checked and consistent**: ΔG = ε_correct − ε_incorrect; P_err = 1/(1+ratio) everywhere; 2 bits/bp and 5 bits/aa in the theory/cards; 4³ = 64, 61 sense, 3 stop, 3.05 codons/aa; factor 2 for two strands (frames already covered by "start at any base position" — the ×3 ambiguity the exam-analysis raises is explicitly answered); 1:10⁹ vs 1:10⁴ fidelity; k_B T = 0.0257 eV at 298 K and ΔG in eV/mol conversions checked.
- **Exam-analysis cautions honoured in the copy**: the 2a/2b counting rule (start + 29 internal codons, stop not counted) is stated; the "4³ = 16" caption is treated as the slide's typo in genetic-code (but not yet in central-dogma — see error 23); the identical poll percentages are flagged as artefacts, not vote shares (applied-biotech); module.json states there is no multiple-choice and no graph-reading question; 2c uses the sheet's factor 2 with the frames argument given.
- The digests' unreconciled items are at least not repeated as fact: the 108-nt/112-nt sequence discrepancy is the one place where this fails (error 16).

## Coverage gaps

- **Q1 genotype/phenotype** is listed only in central-dogma's `absorbs` ("Module framing, learning objectives, and genotype vs phenotype"); no per-topic report shows it is taught, and no practice item asks for it. Add a definition + one recall question.
- **Concept-only exam items without a concept-answer question**: Q16 (DNA storage pros/cons), Q13 (transcription factors), Q15 (epigenetics), Q17 (CRISPR) — the module's practice for these topics is quantitative (restriction-site counts, lac-operon truth tables, ORF statistics) and the exam asks for explanations.
- **"Estimate order of magnitude" (10 items) and "compare two systems" (6 items)** are not practised as distinct skills: every practice answer is an exact number with 3–4 significant figures, and the sheet wants 1–2 s.f.
- **Sheet ambiguities not surfaced in the module's voice**: 2c "about 4 million bp" vs 4a "4.6 Mbp" (both appear in the module — information-content uses 4.6e6, applied-biotech uses 4×10⁶ — with no note that they come from two different sheet questions); metabolome copy-number conflict (>10⁸ on the sheet vs >10⁶ in digest-2); the ×3 reading-frame alternative answer (4.4e3 vs 1.5e3); the reverse-complement 13-aa ORF in B06.
- **central-dogma's duplex-base-composition card** (GC %, H-bonds, N_H = 2N_AT + 3N_GC) has no interactive coverage: the codon calculator carries the sequence-space equations only, not the base-composition ones.
- **Polysome / ribosome-count reasoning** (4dD) is carried by information-content-of-cell's N_rib equation; translation-proofreading's theory never mentions the ~4×10⁴ ribosomes, so the exam's "why so many more ribosomes than mRNAs" is answered in one topic only and not cross-referenced from the ribosome topic.

## Not verifiable

- Whether the theory pages actually cover genotype/phenotype (Q1) — no per-topic verification report mentions it, and the theory part files were not among the files I was given.
- Whether the module explains the sheet ambiguities (4 vs 4.6 Mbp, >10⁸ vs >10⁶, factor 2 vs factor 3 answers, the reverse-complement ORF) in words; the per-topic reports do not test for them and the part files were not read.
- The printed numbering of the exam list: exam-analysis states the list prints no numbers and its A1–A6/Q1–Q17 labels are the author's own. With no exam paper available, any module claim of the form "exam Q7" cannot be confirmed or refuted — only the content mapping can be checked, which is why error 3 asks for content-based labels.
- Whether each interactive actually renders on its topic page (only the .js files were read; no template/registration check), and whether the calculators' UI exposes every variable.
- All per-topic checks rest on slide transcripts, not slide images (images were not read), so quoted wording and illegible annotations remain unverified.
- The exam-preparation "section" itself: no exam-*.json part file was in the named list, so the section was assessed through topics.json `examIds`, the "What the examiner asks" notes and module.json `priorityNotes`; its own structure was not inspected.
