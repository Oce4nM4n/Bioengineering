# neural-networks-for-biology — verification

## Errors

No arithmetic error was found: every numeric claim I re-derived (by a second route) agrees. The findings below are wording, sign, definition and consistency defects.

1. **formulas / `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error`, workedExample step 2 — sign slip.** The card says "the D entry is -1 and the E entry is +1", but the card's own residual is `x_i - Decoder(Encoder(x_i))`: for true one-hot D and reconstructed one-hot E that difference is **+1 at D, -1 at E**. The squared total 2 is correct; only the stated signs are reversed.
2. **Same card, answer — wrong quantity labelled "MSE".** The card defines `L(θ) = (1/N) Σ ||x_i − Dec(Enc(x_i))||²_2` (mean over examples of the full-vector squared error). For this one sequence the card's loss is **e = 2**, not 2/30; 2/30 = 0.067 is a *per-input-entry* average, a different quantity. The answer should read "squared error per sequence e = 2; per-entry mean 2/30 = 0.067".
3. **practice / `bio6-q-neural-networks-for-biology-3` (c) — filter size contradiction.** The filter is introduced as "one of Model A's filters", but Model A's filters are 5×5 (part a, `8(25+1) = 208`), whereas the (c) filter has "three columns … the same in all three rows" (3×3). The computed values (14, 24) are correct for a 3×3 filter. Fix: call it a 3×3 filter, or a 5×5 filter with the outer columns zero.
4. **theory (topic `neural-networks-for-biology`), CNN paragraph — incomplete parameter-count law.** "the parameter count is set by the kernel size rather than the image size" omits the filter count: N = F(K²+1) (16 filters → 160; 8 filters → 208, both in the worked examples). Correct statement: "set by kernel size **and number of filters**, not by image size".
5. **theory, details "Counting parameters (deeper)" — ambiguous total.** "= 16 + 20 + 10 = 46 weights plus biases" reads as 46 weights *plus* biases. The sum already includes the 10 biases: **46 parameters total = 36 weights + 10 biases**. (The formula card's phrasing "46 including biases" is the correct one; the two should match.)
6. **theory, table caption — over-claims what is printed.** "with the node counts and output values printed on the slide" — on p-034 the only *printed numbers* are the RNN's 0.4, 0.8, 0.7, 0.3; the MLP/RNN node counts and the sequence letters are read from the diagrams. Also, on p-034 the autoencoder panel is labelled "Latent representation" (per the notes) with no width printed.
7. **theory, first paragraph vs. autoencoder paragraph — internal tension.** "an output layer that answers the question" does not apply to the autoencoder, which the same section later says "has no task label". Suggested: "an output layer that answers the question (or, for the autoencoder, reproduces the input)".
8. **examples / `bio6-e-neural-networks-for-biology-3`, verification — invalid inference.** "at most 12.5 % of the input survives the bottleneck, which is exactly why 3 residues come back wrong" is not right: 12.5 % bounds the *number of raw entries* the code can hold, not the content, and 17 of 20 residues were recovered exactly, so the error count is not set by the ratio. Same for the answer's "350 of the 400 numbers are discarded" read as a cause. Correct statement: the bottleneck's capacity bounds what can be carried; the residual is compressed because the sequence carries far less information than 400 numbers.
9. **Minor consistency — notation.** practice `...-2` uses `s_tox, s_safe` for the scores while the theory and the formula card use `z` (`z_k`, "Score of class k"). Both are locally defined, but the theory states one convention per quantity.
10. **Minor consistency — autoencoder MSE naming.** examples `-3` and practice `-1` define "MSE per input entry" (6/400 = 0.015; 4/60 = 0.0667) while the card's `L(θ)` is a per-example mean of the vector squared error. Use "per-entry MSE" everywhere to avoid clashing with the card's symbol.

## Checks passed

Re-derived independently (alternate route where possible); all agree.

- Slide MLP 3-4-4-2: (3·4+4) + (4·4+4) + (4·2+2) = 16 + 20 + 10 = **46** (matches theory and formula card).
- CNN card worked example: y_1,1 = 0.5 + (1−3) + (5−7) + (9−11) = **−5.5**; K²+1 = **10**; 5×5 FC = 25+1 = **26**; 26/10 = **2.6×**.
- CNN card softmax: z1 = (−0.5, 3.5), ReLU h = (0, 3.5), z2 = (2.0, 3.5); e²=7.389, e^3.5=33.115, sum 40.504 → **0.182 / 0.818**; params (2·2+2)+(2·2+2) = **12**.
- Example 1 MLP: z = (−2, 4.5, 6), h = (0, 4.5, 6), scores (−0.25, −1.25); p = 0.7788/1.0653 = **0.731 / 0.269** (cross-checked via e¹/(1+e¹) = 0.7311); N = 12 + 8 = **20**; extra neuron adds (3+1)+2 = **6** → **26**; weights-only count 15 as warned.
- Example 2 CNN: N = 16(9+1) = **160**; outputs 62² = **3844**, 254² = **64516**; FC 4096+1 = **4097**; 4097/160 = **25.6**; 256×256 FC = 65537 → **≈410×**; box filter 105/9 = **11.67**, 102/9 = **11.33** grey levels (both inside 0-255); 10/3844 = **0.0026** params per output.
- Example 3 autoencoder: ρ = 50/400 = **0.125**, c = **8**; per substitution 2 wrong one-hot entries → e = 3·2 = **6**; per-entry MSE 6/400 = **0.015**; discarded 350/400 = **0.875**; 17/20 = **85 %** vs 5 % random; per-residue 6/20 = **0.3** of max 2.
- Practice 1: ρ = 12/60 = **0.2**, c = **5**; e = 2·2 = **4**; MSE 4/60 = **0.0667**; discarded 48/60 = **0.8**.
- Practice 2 MLP: z1 = 2 + 0.5 − 3 + 0.25 = **−0.25**, z2 = −1 + 1 + 6 − 1 = **5**, h = (0, 5); scores **5 and 3**; p = 148.413/168.499 = **0.881 / 0.119**; N = 8 + 6 = **14** (4 biases included).
- Practice 3: N_A = 8(25+1) = **208**, positions 196² vs 396²; N_B = 40001 → **192.3×**; at 400×400: 160001 → **769.2×**; y_1,1 = (12−10)+(24−20)+(48−40) = **14**, y_2,2 = (26−22)+(52−44)+(88−76) = **24** grey levels (cross-checked as right-minus-left column sums; sign of the (−1,0,+1) filter → positive = brighter right = darker left, correct).
- Autoencoder card worked example: ρ = 3/30 = **0.1**, c = **10**, e = **2**, per-entry 2/30 = **0.0667**; one-hot D→E changes exactly 2 of 30 entries.
- Units: every quantity is dimensionless except filter outputs, which are correctly in grey levels (0-255) and sit inside the range. RNN scores 0.4+0.8+0.7+0.3 = **2.2**, so "not probabilities" is correct.
- Physics/chemistry: equations are the right laws — softmax, cross-correlation with shared weights (N = F(K²+1)), GCN with D̃^{-1/2}ÃD̃^{-1/2} normalisation (blocks hub domination), tanh RNN update, MSE autoencoder loss; listed assumptions match the formulas (stride 1 / no padding, shared filter, one-hot space, narrower latent).
- Against the source: the MLP 3-4-4-2 topology, CNN "Next layer" with one red cell, RNN A C T C with 4 hidden states and scores 0.4/0.8/0.7/0.3, GCN red node "Updated node features", and autoencoder R G A D I → R G A E I all match p-034 in s-06.md; the classical-method list and the underfit/learning-rate/early-stopping panels match p-031/p-035.

## Not verifiable

- "the next section's ten rules for deep learning in biology" (theory, first paragraph): s-06.md covers only p-031 to p-036 and contains no such rules, so the reference cannot be checked here.
- CNN filter count, GCN layer/node counts and the autoencoder latent width on slide 34: the notes describe these panels qualitatively and print no numbers, so the theory's "filter layers", "message-passing layers" and "narrow latent representation" cannot be quantified from the source.
- Per-base mapping of the RNN outputs: the notes list 0.4, 0.8, 0.7, 0.3 "for A, C, T, C" without stating which value belongs to which base; the theory's ordering is plausible but unconfirmed.
- Whether p-034's printed slide number 34 matches the deck's intended order: the notes flag p-032 as a duplicate printed as 30, so slide numbering on this deck is already inconsistent.
