# BIO6 — verification report

## Verdict

**Errors found that must be fixed.** 73 errors: 63 from the ten per-topic reports (merged in full) and 10 found at module level (exam-prep page, topic spine, priority rule, calculator variable text, simulator/card attachment, cross-topic symbols and numbers). Three change a formula's meaning — the gradient identity (sign), the head-width divisibility (direction), the log-base factor (3.32×, not 100×) — one changes a headline count by 100×, and one is a priority tier that contradicts the module's own stated rule. The topic tiers in `topics.json`/`module.json` are otherwise sound and match the exam analysis; coverage of the exam list, the concept table and both digests is complete; the exam section's shape and traps are right.

Tag key (used in the error list): topic tags FR=ai-in-biology-framing, OM=omics-and-big-data, ML=ml-foundations-and-methods, MT=model-training-and-validation, NN=neural-networks-for-biology, PS=protein-structure-prediction, TR=transformers-and-attention, DF=diffusion-and-generative-models, DN=de-novo-design-and-therapeutics, QU=quantum-computing-ethics-and-outlook; kind tags th=theory, fo=formulas, ex=examples, pr=practice (files `src/bio6/parts/<kind>-<topic>.json`); ids are `bio6-<kind>-<topic>-<n>`.

## Errors

**ai-in-biology-framing (7)**

1. `FR/ex-2` commonMistakes[1]: "4^150 = 10^90 is five orders of magnitude too small" → the ratio is 20^150/4^150 = 5^150 ≈ 7×10^104, i.e. ~105 orders; 4^150 = 2.04×10^90. Why: the printed factor is wrong by ~10^100.
2. `FR/ex-1` commonMistakes[0] and `FR/pr-1` note: "log10 4 → answer 100× too small" → factor = log2 4/log10 4 = 2/0.602 = 3.32× (9.2×10^6 → 2.77×10^6 bits). Why: 100× is wrong by ~30×.
3. `FR/ex-3` concepts[1] and verification[0]: "entropy per base must lie between 1 and 2 bits" / "close to the 1-bit limit of a two-symbol alphabet" → bound is 0 ≤ H ≤ log2 4 = 2 bits; H ≥ 1 only if no base exceeds 50 %; 1.722 is not near 1.
4. `FR/ex-3` step 2: "0.8 × 1.322 = 1.0575" → 1.0576; sum 1.722 and the final H are unchanged.
5. `FR` no Shannon-entropy formula card, yet `FR/ex-3` and `FR/pr-2` need H = −Σ p log2 p and their formulaIds point at `bio6-f-ai-in-biology-framing-genome-information` (uniform only). → add an entropy card and a theory line, or point the items at the omics entropy card.
6. `FR/th` "Four classic errors" item 2: attributes "the module's polls argue…" → polls carry no readable result; support is the p-009 pull-quote.
7. `FR/fo-sequence-space` assumptions[3]: "Alphabet fixed and equiprobable" → N = n^L needs fixed L, n symbols and independent positions only; frequencies affect entropy, not the count.

**omics-and-big-data (6)**

8. `OM/fo-shannon-entropy` commonMistakes[0]: "0.301 digits/base" → log10 4 = 0.602 digits/base (0.301 is the two-letter value); the same entry calls 2 bits/base "the slide's" — no slide prints it.
9. `OM/fo-multiomics-factorisation` workedExample.steps[3]: "(432 + 108)/1000 = 0.60" → 540/1000 = 0.54, and it is the joint (protein high ∧ metabolite high); p(protein high) = (480 + 120)/1000 = 0.60. Why: as printed the line contradicts its own next clause.
10. `OM/th` "Key takeaway": "not a volume problem" → the poll says "not only because of dataset size"; volume is insufficient, not excluded (the module's own p-009 asserts volume).
11. `OM/th` multiomics paragraph: "sequence fixes transcript …" → use "conditions/biases"; the layers are stochastic by the module's own poll 3.
12. `OM/th` omics-families list: attributes "3 billion letters" to the omics-families slide (p-010 prints no numbers) → the figure comes from p-007 / p-104.
13. `OM/th` figure SVG: bottom panels drawn as rounded rects; slide p-015 has circular-cropped panels (cosmetic mismatch).

**ml-foundations-and-methods (8)**

14. `ML/th` figure caption "Slide p-028": colours wrong → the unsupervised and supervised grouping discs are white; pink = Dimensionality reduction + Clustering; orange = Classification + Regression; only Reinforcement learning is purple; application labels hang off the family discs.
15. `ML/th` "Deeper" block: "Clustering in panel e is k-means" → panel e names no algorithm (p-035 lists Hierarchical and K-means); state the family and mark fixed-k/spherical-cluster properties as k-means' own.
16. `ML/fo-soft-margin-svm` assumptions[1]: "classes are (approximately) linearly separable" → soft margin does not require separability (slack prices violations; the card's own example has ξ₃ = 2.0). Why: it teaches the hard-margin case.
17. `ML/th` "Choosing between the five classical methods": "SVM: … many features" contradicts its own "Deeper" block and the p-030 branch (small, fixed number of features → classical methods); examples/practice select SVM on 12 and 9 features.
18. `ML/th` "Classic errors" (4) and `ML/pr-4` answer (a)/note: p-025's key asserted as the intended answer → all four p-025 bars render ###%, no key is recoverable; hedge or attribute to the exam list.
19. `ML/pr-4` answer (c): "oscillating around a poorer solution" → panel e shows a plateau, no oscillation ("falls quickly then levels off at a higher loss plateau").
20. `ML/th` PCA equation: X used for centred (left) and uncentred (right) → v_k = argmax Var((X − X̄)v). Why: the caption's covariance-eigenvector claim needs the centred form.
21. `ML/fo-soft-margin-svm` rearrangement "hinge loss of one sample": "Zero once a point is correctly classified outside the margin" → zero when y·f ≥ 1, including exactly on the margin.

**model-training-and-validation (3 + 1)**

22. `MT/fo-training-loss` rearrangements[2]: "∇_θ L(θ_t) = −(1/η)(θ_t − θ_{t+1})" → (θ_t − θ_{t+1})/η, no minus. Why: the card's own example returns (−2.0, +1.0) instead of (2.0, −1.0).
23. `MT/ex-1` alternatives[1]: "grad L = −(θ_t − θ_{t+1})/η = (0.0240, −0.0150)" → with the minus it equals (−0.0240, +0.0150); the quoted vector is right.
24. `MT/th` "Why biology is hard for AI" items 3–4: "each new label costs months", "tens of thousands of features per sample" → not on slide p-044 (five reason names only); drop or mark as illustration.
25. `MT/th` body text and table row "Too high (red, panel e)": "overshoots the minimum and oscillates around it" → panel e (p-031) shows a plateau, no oscillation; contradicts the corrected answer in `ML/pr-4`.

**neural-networks-for-biology (10)**

26. `NN/fo-autoencoder-reconstruction-error` workedExample step 2: "the D entry is -1 and the E entry is +1" → residual x − recon is +1 at D, −1 at E (total 2 correct).
27. `NN/fo-autoencoder-reconstruction-error` answer: labels 2/30 as "MSE" → the card's L = 2 for the sequence; 2/30 = 0.0667 is a per-entry mean.
28. `NN/pr-3` (c): "one of Model A's filters" (Model A is 5×5, part a 8(25+1) = 208) but the filter shown is 3×3 → call it 3×3, or a 5×5 with zero outer columns.
29. `NN/th` CNN paragraph: parameter count "set by the kernel size rather than the image size" omits the filter count → N = F(K²+1) (16 filters → 160; 8 → 208).
30. `NN/th` "Counting parameters (deeper)": "= 16 + 20 + 10 = 46 weights plus biases" → 46 parameters total = 36 weights + 10 biases (the card's "46 including biases" is right).
31. `NN/th` table caption: "with the node counts and output values printed on the slide" → only the RNN's 0.4/0.8/0.7/0.3 are printed; node counts are read from diagrams; the autoencoder panel prints no latent width.
32. `NN/th` first paragraph "an output layer that answers the question" vs the autoencoder paragraph "has no task label" → "(or, for the autoencoder, reproduces the input)".
33. `NN/ex-3` verification: "at most 12.5 % … exactly why 3 residues come back wrong" → the ratio bounds raw entries carried, not content; 17 of 20 residues were recovered exactly.
34. `NN/pr-2` uses s_tox, s_safe where the theory and card use z (z_k) → one convention per quantity.
35. `NN/ex-3` and `NN/pr-1` "MSE per input entry" (6/400 = 0.015; 4/60 = 0.0667) clashes with the card's per-example L → label it "per-entry MSE".

**protein-structure-prediction (5)**

36. `PS/ex-1` alternatives: "each residue contributes 25 GDT points per shell" → per-residue value is 100/(4N) = 1.5625 (N = 16 → 6.25 / 4.6875 / 3.125 / 1.5625 / 0); 25 is the shell's percentage weight.
37. `PS/th` PAE caption: "the diagonal band is what tells you the domains are placed consistently" → the diagonal gives each domain's internal fold reliability; relative placement is read from the off-diagonal blocks; contradicts `PS/pr-4`.
38. `PS/th` PAE SVG: band drawn with `rotate(-45 480 100)` → anti-diagonal; use `rotate(45 …)` to match the main diagonal in the caption and p-063.
39. `PS/fo-sequence-and-conformation-space` variable "20": "(4^3 = 61 sense + 3 stop)" → "4^3 = 64 = 61 sense + 3 STOP".
40. `PS/fo-sequence-and-conformation-space` workedExample steps 4–5: "5.15×10^38 / 3.156×10^7" and "1.63×10^31 / 1.38×10^10" divide by mantissas → parenthesise the denominators; the quoted results are right.

**transformers-and-attention (5)**

41. `TR/th` "Deeper" item (2): "d_model must divide by h" → h must divide d_model (d_model = h·d_k); contradicts `bio6-f-transformers-and-attention-multi-head` ("d_model is divisible by h"). Why: a student could conclude h = 384.
42. `TR/th` positional-encoding paragraph: "wavelength grows by a factor of 10000 for each pair" → per-pair factor 10000^(2/d_model) (10 at d_model = 8, matching `TR/ex-3`); 10000 is the total span 2π → 10000·2π.
43. `TR/th` "Two details in that formula" and `TR/fo-scaled-dot-product` assumption 1 / rearrangement note: variance d_k claimed from mean 0 and variance 1 alone → also needs independent entries (if q = k, Var = 0); `TR/pr-4`'s derivation is the right one.
44. `TR/th` sub-layer table row "Linear → Softmax": "Keys & values from: a fixed projection" → the output head takes no keys or values; it is a learned d_model → d_vocab projection (weight-tied).
45. `TR/th` decoder paragraph: "Its first attention sub-layer is the encoder's self-attention, but with a causal mask" → the decoder's first sub-layer is masked self-attention over its own shifted-right embeddings; cross-attention is second (contradicts the file's own table and "Classic errors").

**diffusion-and-generative-models (5)**

46. `DF/th` first figure SVG: step labels 2, 3, 4, 5 → the slide (p-077) prints 1, 2, 3, 4, as the file's own caption says.
47. `DF/th` first paragraph: woman-surfing and Einstein-with-gold-car images attributed to the "Midjourney gallery" → they are on p-075 (Midjourney-style output); the gallery slide p-076 shows architecture, machinery, interiors.
48. `DF/pr-3` answer (c): "the trajectory cannot wander" → self-conditioning helps keep the trajectory from wandering.
49. `DF/th` "Deeper" details: the ELBO decomposition names the KL term twice → ELBO = prior-matching term + reconstruction term + KL(q(x_{t-1}|x_t,x_0) ‖ p_θ(x_{t-1}|x_t)); the noise-MSE objective stands in for the reconstruction term.
50. `DF/th` RFdiffusion figure 2: reverse chain start box (and caption) labelled Xₜ → X_T; keep X_{t−1} only in the single-step equation.

**de-novo-design-and-therapeutics (8)**

51. `DN/ex-2` commonMistakes[0]: "0.25 µL, ten times too little binder" → the wrong reading gives 15 pmol → 0.025 µL, 100× too little (0.25 µL would be R = 1).
52. `DN/fo-binder-excess-ratio` variables: c_binder in mM and c_toxin in µM while R = c_binder·V_binder/(c_toxin·V_toxin) divides them → 1000× error; declare both in one unit (the worked example is unaffected).
53. `DN/th` snake-venom paragraph: "the binder is redesigned against the α-cysteine of AchR itself" → α-cysteine is a residue of the toxin, inside its AchR-binding patch; the binder targets the toxin.
54. `DN/th` snake-venom paragraph: "first real clinical application" → "first demonstrated application, still preclinical" (mouse-survival and cell-killing assays).
55. `DN/th` "Key idea": "designs therapeutic binders in weeks rather than months" → 1 month rather than 6 months.
56. `DN/th` mouse-survival table row "C, CT (controls, no binder)" → the labels' meaning is not printed; say "no bars drawn (0 % implied); meaning not printed".
57. `DN/pr-1` (c): the hybridoma-only steps are not fully named — plasma-cell isolation is missing → name immunization, plasma-cell isolation, fusion, expansion; keep "two immunological bottlenecks".
58. `DN/th` opening paragraph and "Key idea": "RFdiffusion runs the logic of AlphaFold backwards" → it inverts RoseTTAFold (sequence → structure); AlphaFold2 is the downstream filter.

**quantum-computing-ethics-and-outlook (5)**

59. `QU/fo-circuit-success-probability` assumptions[1]: "e^(−εD) accurate only for small εD (roughly εD ≤ 0.1)" → relative error ≈ ε²D/2, so use it when ε²D ≪ 1. Why: the rule forbids the module's own numbers (ε = 7×10⁻⁴, D = 5000 → εD = 3.5, error 0.12 %) and the card's own εD = 10 example.
60. `QU/th` "Doing the arithmetic on the table" vs card assumptions[3] ("using the slowest gate") → the theory mixes fastest gates for superconducting/fluxonium (5×10⁴, 10⁵) with the slowest for trapped ions (6×10⁶); use one convention per platform.
61. `QU/ex-outlook-1` answer: "2.3×10^4 layers needed" → 2.3×10^4 is B's 99 %-success ceiling; 8,000 layers are needed (8×10^6 gates fit).
62. `QU/th` paragraph 2: "seven platforms on four numbers" → five quantitative rows (qubit count, coherence, gate fidelity, gate time, scalability); the file's own table has five.
63. `QU/ex-outlook-3` step 3 and answer: "480 of the 9,600 unique proposals … 5.0 % of unique proposals" → needs the assumption that the 40 peptides tested per run are drawn from the non-repeating ones.

**Module level (10)**

64. `src/bio6/parts/exam.json` focus entry "Transformers and the role of attention": priority **"high"** → must be **medium**. Its own evidence is "2 of the 30 items (E15, P13)", and `module.json`'s rule is 3+ = high, 1–2 = medium; `topics.json` and `module.json` both give transformers medium. Why: the entry even calls itself "Thinnest of the high topics".
65. `src/bio6/parts/exam.json` focus entry "AI contains ML contains DL, learning paradigms and transfer learning": evidence "4 of the 30 items (E8, E9, E11, P08)" omits E12 → `topics.json` and `module.json` count 5 (adding E12) and `module.json`'s "32 touches over 30 items" depends on E12 reaching two topics. Why: the two files disagree on the same topic's evidence.
66. `src/bio6/module.json` priorityNotes: "every topic page names the exam items it answers, so the tiering can be checked" → the "What the examiner asks" notes carry no E/P ids except `ML`'s E9/E10 (FR, OM, MT, PS name polls without ids). Why: items cannot be mapped to topics from the pages. Compounding this, the same poll stems are answered on more than one page (optimisation view / poor performance on new data / why deep nets suit sequences on both `ML` and `MT`; the transformer poll on both `PS` and `TR`).
67. `src/bio6/calculators/03-attention-calculator.js` variable d_k: "Must be a whole number, so d_model has to divide by h" → h must divide d_model. Why: the file's own notes say "d_model must be divisible by h", and `bio6-f-transformers-and-attention-multi-head` is right.
68. `src/bio6/topics.json` neural-networks-for-biology.calculatorIds includes "attention-calculator" → that topic's cards are MLP, CNN and autoencoder only; no attention card.
69. `src/bio6/topics.json` ai-in-biology-framing.calculatorIds includes "structure-score-calculator" → its Panel A (GDT) and Panel B (N_seq = 20^n, N_conf = 3^n) are protein-structure-prediction's cards; framing's cards are I = L log2|Σ| and N = n^L. Why: the calculator's n = residues and L = nucleotides also collide with framing's n = alphabet size and L = sequence length.
70. `src/bio6/topics.json` ml-foundations-and-methods.simIds and neural-networks-for-biology.simIds include "overfitting-lab-sim" → its equations (MSE loss, gradient step, t* = argmin L_val, generalisation gap) are model-training-and-validation's cards; neither topic has those cards.
71. Cross-topic symbol clash: N = genome length in `OM/fo-shannon-entropy` (I = N·H) but N = size of the sequence space in `FR/fo-sequence-space` (N = n^L), and the two topics share the genome-information calculator; L = genome length in `FR/fo-genome-information`, sequence length in `FR/fo-sequence-space`, and nucleotides of the coding sequence in `PS/fo-sequence-and-conformation-space` and the structure-score calculator. Why: one symbol, three quantities.
72. Cross-topic number: 20^150 is printed as 1.41×10^195 (`FR/ex-2`) and 1.43×10^195 (`PS/ex-2`); the value is 1.427×10^195.
73. `src/bio6/parts/exam.json` focus entry "Framing, ethics and the outlook" (topicIds framing + quantum) puts E10 (dataset bias) in the framing/ethics focus, but the E10 material (well-studied proteins over-represented in the training database) is taught only in `ML/th` ("Deeper: when transfer learning fails") and `PS/th` (transfer-learning blocks); the quantum/ethics page carries just the generic "Bias in medical AI" tile. Why: the topic credited with E10 has no E10 material, and the exam section's topicIds point away from where it is taught.

## Checks passed

- **Priorities (topics.json / module.json).** All 10 tiers follow the module's own rule and the exam-analysis counts: high = protein-structure 7, model-training 5, ml-foundations 5, omics 4, neural-networks 4; medium = framing 2, transformers 2, quantum/ethics 2, diffusion 1; low = de-novo 0. No high topic rests on a single mention and no low topic rests on several. The 32 touches over 30 items reconcile with E3 and E12 each reaching two topics.
- **Structure.** Every topic has theory, formulas, examples and practice parts; every formulaId, exampleId and examId in `topics.json` resolves to an existing id; each topic carries ≥2 formula cards, 3 worked examples and 3–4 practice questions.
- **Coverage of the sources.** Every concept in the exam-analysis frequency table maps to a topic (E9 transfer learning → ML, E10 dataset bias → ethics, E16 diffusion → DF, and so on); both digests' lecture blocks map onto topics via the `absorbs` lists, including the zero-coverage ones (AlphaGenome, MoleculeNet, quantum platforms, hybrid peptide pipeline, CAR-T, snakebite antitoxin, codon table, pLDDT/PAE, industry projects).
- **Exam section shape.** The lede's 9 MC / 6 conceptual / 1 discussion matches the exam analysis; the question types reproduce it (11 four-option and 3 open polls, 0 calculation items); the 10 traps cover every caution in the exam analysis (BIO5 filename collision, no exercise sheet, no printed option sets, unrendered polls, E2/E5/E7/E10 unnamed targets, gridline reads vs measurements, diffusion direction, GDT vs pLDDT vs PAE vs BLEU, units and normalisations, zero-coverage over-investment, flattened taxonomies). The focus items' evidence quotes the concept-frequency counts correctly except where noted in errors 64–65.
- **Interactives — correct attachments.** genome-information-calculator ↔ `OM/fo-shannon-entropy` (H, I = N·H) and `FR/fo-genome-information` (I, S = I/8); least-squares-fit-calculator ↔ `ML/fo-ols-least-squares` (β₁ = Sxy/Sxx, β₀, SSE) and reproduces that card's example (β₁ = 1.05, β₀ = 0.11, SSE = 0.0070); structure-score-calculator ↔ `PS/fo-gdt-score` and `PS/fo-sequence-and-conformation-space` (reproduces the 10-residue GDT 52.5 example, N_seq = 20^n, N_conf = 3^n); quantum-circuit-sim ↔ both quantum cards (f₂^D, D₉₉ = ln(1/0.99)/ε, N_gates = T_coh/T_gate, |α|²); a375-kinetics-sim ↔ the de-novo cards (A(t) = A₀e^{t/τ}, t₁/₂ = τ ln 2, R = c_binder·V_binder/(c_toxin·V_toxin)). The simulator defaults were re-derived and are correct (e.g. 0.995^1000 = 0.67 %, one run in 150; A375 100 % → 521 % at 66 h with τ = 40 h; cancelled fraction ≈ 102 %).
- **Cross-topic numbers.** 6× speed-up (6 months → 1 month), 750 MB per haploid genome, ~2 % coding, 5 folds + 1 test block, 44 minibinders, 106,970 ligands, A375 375 % / 420 % / 55–65 %, 64 codons with 3 STOP, GDT 34/41/34/30/30/41/57/87 are used consistently in theory, cards, examples and practice; units (bits→bytes ÷8, MB = 10⁶, Å/ps/s/yr conversions) are consistent.

## Coverage gaps

1. **Transfer learning (E9) has no formula card.** It is taught in `ML/th` (with the equation θ* = argmin[L_target(θ) + λ‖θ − θ₀‖²]) and applied in `PS/th`, and `module.json` flags it as an exam item the slides never introduce — but neither topic lists a transfer-learning card in `formulaIds`. Add one (θ₀ pre-training, θ* fine-tuning, λ = 0 → scratch, λ → ∞ → θ₀).
2. **trRosetta / contact-map constraints are claimed but absent.** `topics.json` lists "From domain structure to sequence: contact maps, trRosetta and design constraints" among de-novo's `absorbs`, but the string "trRosetta" appears nowhere in the de-novo theory, formulas, examples or practice; the digest's constraint numbers (S = 8 over n = 6/5/5) are uncovered.
3. **The diffusion topic has no interactive.** It has two formula cards (forward noising, reverse step) but no calculator or simulator is attached to it, while less numerical topics (framing) carry two calculators.
4. **The framing topic's entropy items depend on another topic's formula.** `FR/ex-3` and `FR/pr-2` need H = −Σ p log2 p, which exists only as the omics card (and inside the genome-information calculator); the framing page itself has no card for it (see error 5).
5. **No codon-lookup support.** `module.json`'s overview lists "the codon table as a lookup", and `PS/th` gives 64 = 61 sense + 3 STOP with the AUG start codon, but there is no interactive or practice item that asks a student to look a codon up.
6. **No exam-style option sets exist anywhere.** The 9 MC stems have no printed options and no poll has a key, so the module's own practice items are the only option-level material; this is stated in the exam traps but means MC drilling has no authentic option set to work against.

## Not verifiable

- **Poll vote shares and any audience key.** Every Vevox result slide renders `###%` / `##.##%` (p-024, p-025 never render, P09's body is empty, p-064 and p-066 show 0 % on all options), so no vote share and no printed key exists for the 14 polls; the intended answers the module gives cannot be checked against the slides.
- **The exam list itself.** `List_exam_questions_BIO5.txt` is not among the supplied files; the wording of E1–E16, the MC option sets and the exact 16-item/9-MC/6-conceptual/1-discussion split are known only through `exam-analysis.md` and the topic pages.
- **Slide images.** PNG/JPG slides were not read (excluded by the rules), so every slide-fidelity claim rests on the s-01…s-20 survey notes quoted in the per-topic reports; rendered colours, geometry and figure details are checked against those descriptions only.
- **"AlphaFold2 at ≈87 GDT" (framing theory).** The notes support ≈87 only as a gridline read of the CASP chart; the published CASP14 AlphaFold2 average is ≈92, and the slides print no value.
- **Multi-topic items cannot be attributed to pages.** Whether E3 and E12 are "counted" for ML or for neural-networks depends on the pages naming them, which they do not (error 66).
- **Simulator behaviour.** The simulators were checked by re-deriving their stated default numbers from their printed equations, not by running them; qualitative observation strings (e.g. "training loss falls below the noise floor σ²", "η = 0.8 jitters") are model outputs, not slide facts.
- **Module assembly.** The build and the schema that turns the parts JSON into site pages were not read (excluded by the rules), so only the JSON content was checked, not the rendered pages.
