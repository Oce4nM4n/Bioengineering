# BIO6 — Exam Problem-Solving Workflows

**Module:** BIO6 — Quantitative biology: information, inference, learning and generative models, DTU 27020 Bioengineering.
**Document:** `docs/exam-workflows/bio6-workflows.md`
**Purpose:** Map every potential exam question to the theory formulas, calculators and worked examples that answer it, and give step-by-step generalized procedures so every question falls under a named problem-solving route.

**Constraint honored:** no source files were modified. Only this documentation file was created.

---

## 1. Module overview

**BIO6** is the computational/inference module. It treats biology as an information-processing problem: genome information content, least-squares fitting of data, neural networks (MLP, CNN, attention/transformers), SVMs, training dynamics (loss, early stopping), genetic circuit reliability, and diffusion generative models. The quantitative side spans information theory, linear algebra, probability, and ML architecture arithmetic.

**Module:** `bioengineering-course` — 10 topics, formulas, worked examples, 14 calculators, 3 simulations, exam entries (Q1–Q5 quantitative, C1–C12 conceptual).

### Exam structure

| Entry type | Count | IDs | Nature |
|---|---|---|---|
| Quantitative | 5 | Q1–Q5 | Calculation with information/ML/architecture formulas |
| Conceptual | 12 | C1–C12 | Interpretation, mechanism, comparison |

### Quantitative core (Q1–Q5)

| ID | Topic | Formula | Calculator |
|---|---|---|---|
| Q1 | Genome information content | `I = log₂(4^L) = 2L` bits | `bio6-genome-information-calculator` |
| Q2 | Least-squares fit | slope, intercept, R² | `bio6-least-squares-fit-calculator` |
| Q3 | MLP forward pass | layer-by-layer `a = σ(Wx+b)` | `bio6-mlp-forward-pass-calculator` |
| Q4 | CNN convolution | output size = (W − F + 2P)/S + 1 | `bio6-cnn-convolution-calculator` |
| Q5 | Training loss / early stopping | loss curve, gap = train − val | `bio6-training-loss-calculator`, `bio6-early-stopping-gap-calculator` |

### Topic inventory

| # | Topic ID | Topic name | Priority formulas | Calculators | Sims |
|---|---|---|---|---|---|
| 1 | `genome-information` | Genome information content | I = 2L bits/base | genome-information | — |
| 2 | `least-squares` | Least-squares regression | slope, intercept, R² | least-squares-fit | regression-sim |
| 3 | `mlp-neural-network` | Multi-layer perceptron forward pass | z = Wx+b, a = σ(z) | mlp-forward-pass | mlp-sim |
| 4 | `cnn-convolution` | CNN convolution arithmetic | output size, params | cnn-convolution | cnn-sim |
| 5 | `attention-transformer` | Attention, multi-head, softmax | softmax, QKᵀ/√d_k | attention, multi-head-attention | attention-sim |
| 6 | `svm` | Soft-margin SVM | margin, support vectors | soft-margin-svm | svm-sim |
| 7 | `training-dynamics` | Loss curves, early stopping | training loss, val loss, gap | training-loss, early-stopping-gap | training-sim |
| 8 | `genetic-circuits` | Circuit success probability | P(success) = ∏p_i | circuit-success-probability | circuit-sim |
| 9 | `diffusion-models` | Forward/reverse diffusion | q(x_t\|x_0), p_θ(x_{t-1}\|x_t) | forward-diffusion, reverse-diffusion-step | diffusion-sim |
| 10 | `structure-score` | Biomolecular structure scoring | structure score | structure-score | — |
| 11 | `standard-error` | Standard error scaling | SE = σ/√n | standard-error-scaling | — |

**Totals:** ~18 theory formulas, 14 calculators, ~11 simulations (some listed under topics), 17 exam entries.

### Exam priorities (from `src/bio6/module.json`)

| Priority | Areas | Evidence |
|---|---|---|
| **High** | Quantitative core Q1–Q5 | All five quantitative exam bullets are inference/architecture calculations; exercise sheet concentrates here. |
| **High** | C1 genome information (bits/base), C4 least squares, C7 MLP forward pass, C9 attention, C11 early stopping | Reinforced by exercise sheet (bits, regression, forward pass, attention). |
| Medium | C2 genome information scale, C3 standard error, C5 CNN convolution, C6 SVM margin, C8 softmax, C10 structure scoring, C12 genetic circuits | Conceptual + some calculation. |
| Low | Diffusion models (forward/reverse steps) | Named but fewer exercise items. |

### The three biggest mark traps

1. **Genome information: 2 bits/base, not 4** — `I = log₂(4^L) = 2L` bits; students say "4 bits per base" (confusing 4 bases with 4 bits).
2. **CNN output size formula** — `(W − F + 2P)/S + 1`; students forget the `+1`, forget padding `2P` (applied on both sides), or use filter size F instead of stride S in denominator.
3. **Early stopping gap sign** — gap = training loss − validation loss; positive gap = overfitting (val loss rising while train loss falls). Students invert the sign or misread which loss is which.

---

## 2. Per-topic deep dives

### 2.1 Genome information content

**Topic:** `genome-information` — Genome information content (high priority — Q1, C1, C2)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Information per base | `bio6-genome-information-calculator` | `log₂(4) = 2 bits/base` | 4 equally likely bases → 2 bits each. |
| Genome information | `bio6-genome-information-calculator` | `I = 2L` bits | L bases → 2L bits (uniform). |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Genome information content | `bio6-genome-information-calculator` | I, L, bits_per_base | `I = L × log₂(A)`, A=4 → 2 bits/base |

**Practice questions — deep dives**

#### `bio6-q-info-1` — Information content of a genome (easy)

**Question:** A bacterial genome is 5×10⁶ bp. How many bits of information (assuming uniform base distribution)?

**Generalized problem type:** "Given L — find I = 2L bits." Information content.

**Generalized problem-solving procedure:**

```
1. I = L × log₂(4) = L × 2 bits = 5×10⁶ × 2 = 1×10⁷ bits = 10 Mbit.
2. In bytes: 10⁷ / 8 = 1.25×10⁶ bytes ≈ 1.25 MB.
3. Trap: 2 bits/base, NOT 4 bits/base (4 bases ≠ 4 bits; log₂(4) = 2).
```

**Formula(s):** `bio6-genome-information-calculator`

**Calculator:** `bio6-genome-information-calculator` — inputs `L = 5e6`, `A = 4`, target `I` → `I = 1×10⁷ bits`.

**Generalized question variations:**
- Different genome length L.
- Convert bits → bytes (÷8).
- Non-uniform base frequencies → Shannon entropy (less than 2 bits/base).

**Common mistakes:** 4 bits/base error; bits vs bytes (÷8).

**Links:** Formula `bio6-genome-information-calculator`; Calculator `bio6-genome-information-calculator`; Worked example `bio6-e-info-1`.

---

#### `bio6-q-info-2` — Information per base vs protein (medium)

**Question:** Compare information per base (DNA) vs per amino acid (protein).

**Generalized problem type:** "Given alphabet sizes — compare bits per monomer." log₂(A).

**Generalized problem-solving procedure:**

```
1. DNA: A = 4 → log₂(4) = 2 bits/base.
2. Protein: A = 20 → log₂(20) ≈ 4.32 bits/aa.
3. Ratio: protein carries ~2.16× more information per monomer than DNA.
4. But: 1 aa = 3 nt → per coding nt, protein = 4.32/3 ≈ 1.44 bits/nt < 2 bits/nt DNA (degeneracy).
5. Trap: compare same units (per base vs per aa vs per coding nt).
```

**Formula(s):** `bio6-genome-information-calculator`

**Calculator:** `bio6-genome-information-calculator` — inputs `A = 4` → 2 bits/base; `A = 20` → 4.32 bits/aa.

**Generalized question variations:**
- Different alphabet size A.
- Per coding nucleotide (divide by 3).

**Common mistakes:** per-aa vs per-nt confusion; forgetting degeneracy reduces information per nt.

**Links:** Formula `bio6-genome-information-calculator`; Calculator `bio6-genome-information-calculator`; Worked example `bio6-e-info-2`.

---

#### `bio6-q-info-3` — Non-uniform base frequencies / Shannon entropy (hard)

**Question:** DNA with base frequencies p = (0.4, 0.1, 0.1, 0.4). Find information per base (Shannon entropy).

**Generalized problem type:** "Given base frequencies — find H = −Σpᵢlog₂pᵢ." Shannon entropy.

**Generalized problem-solving procedure:**

```
1. H = −[0.4·log₂(0.4) + 0.1·log₂(0.1) + 0.1·log₂(0.1) + 0.4·log₂(0.4)].
   log₂(0.4) = −1.322; log₂(0.1) = −3.322.
   H = −[0.4(−1.322) + 0.1(−3.322) + 0.1(−3.322) + 0.4(−1.322)]
   = −[−0.529 − 0.332 − 0.332 − 0.529] = 1.722 bits/base.
2. Uniform max = 2 bits/base; bias reduces information.
3. Trap: log₂ not ln (bits not nats); minus sign; H < 2 when biased.
```

**Formula(s):** Shannon entropy H = −Σpᵢlog₂pᵢ

**Calculator:** none directly — HAND CALCULATION (genome-information calculator assumes uniform).

**Generalized question variations:**
- Different frequencies.
- Total genome bits = H × L.

**Common mistakes:** ln instead of log₂; missing minus sign; H > 2 (impossible for DNA).

**Links:** Formula Shannon entropy; Calculator `bio6-genome-information-calculator` (uniform case); Worked example `bio6-e-info-3`.

---

#### `bio6-q-info-4` — Genome information scale comparison (medium)

**Question:** Compare information content of a virus (10⁴ bp), bacterium (5×10⁶ bp), human (3×10⁹ bp).

**Generalized problem type:** "Given different L — compare I = 2L." Scale reasoning.

**Generalized problem-solving procedure:**

```
1. Virus: 10⁴ × 2 = 2×10⁴ bits = 2.5 kB.
2. Bacterium: 5×10⁶ × 2 = 10⁷ bits = 1.25 MB.
3. Human: 3×10⁹ × 2 = 6×10⁹ bits = 750 MB.
4. Ratios: human/bacterium = 600×; bacterium/virus = 500×.
5. Trap: linear in L (I = 2L), so information scales linearly with genome length.
```

**Formula(s):** `bio6-genome-information-calculator`

**Calculator:** `bio6-genome-information-calculator` — three separate computations.

**Generalized question variations:**
- Different genome sizes.
- Compare to storage media (CD, DVD).

**Common mistakes:** thinking information scales super-linearly; unit errors (bits vs bytes).

**Links:** Formula `bio6-genome-information-calculator`; Calculator `bio6-genome-information-calculator`; Worked example `bio6-e-info-1`.

---

### 2.2 Least-squares regression

**Topic:** `least-squares` — Least-squares regression (high priority — Q2, C4)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Least-squares slope | `bio6-least-squares-fit-calculator` | `m = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)²` | Best-fit slope. |
| Least-squares intercept | `bio6-least-squares-fit-calculator` | `b = ȳ − m·x̄` | Best-fit intercept. |
| R² coefficient of determination | `bio6-least-squares-fit-calculator` | `R² = 1 − SS_res/SS_tot` | Fraction of variance explained. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Least-squares fit | `bio6-least-squares-fit-calculator` | m, b, R², predictions | slope, intercept, R² |

**Practice questions — deep dives**

#### `bio6-q-ls-1` — Best-fit line from 3 points (easy)

**Question:** Points (1,2), (2,3), (3,5). Find least-squares slope m and intercept b.

**Generalized problem type:** "Given (x,y) pairs — find m, b." Least-squares fit.

**Generalized problem-solving procedure:**

```
1. x̄ = (1+2+3)/3 = 2; ȳ = (2+3+5)/3 = 10/3 ≈ 3.333.
2. Σ(x−x̄)(y−ȳ) = (−1)(−1.333) + (0)(−0.333) + (1)(1.667) = 1.333 + 0 + 1.667 = 3.0.
3. Σ(x−x̄)² = (−1)² + 0² + 1² = 2.
4. m = 3.0/2 = 1.5; b = ȳ − m·x̄ = 3.333 − 1.5×2 = 3.333 − 3 = 0.333.
5. Line: ŷ = 1.5x + 0.333. Check: at x=2 → 3.333 = ȳ ✓ (line passes through (x̄,ȳ)).
6. Trap: line always passes through (x̄, ȳ) — use as sanity check.
```

**Formula(s):** `bio6-least-squares-fit-calculator`

**Calculator:** `bio6-least-squares-fit-calculator` — inputs `x=[1,2,3]`, `y=[2,3,5]`, target `m` → 1.5, `b` → 0.333.

**Generalized question variations:**
- Different points.
- Predict ŷ at new x.

**Common mistakes:** arithmetic in sums; forgetting line passes through (x̄,ȳ).

**Links:** Formula `bio6-least-squares-fit-calculator`; Calculator `bio6-least-squares-fit-calculator`; Worked example `bio6-e-ls-1`.

---

#### `bio6-q-ls-2` — R² and goodness of fit (medium)

**Question:** Same data (1,2),(2,3),(3,5); line ŷ = 1.5x + 0.333. Find R².

**Generalized problem type:** "Given data and fit — find R²." Variance explained.

**Generalized problem-solving procedure:**

```
1. Predictions: ŷ₁ = 1.833, ŷ₂ = 3.333, ŷ₃ = 4.833.
2. Residuals: y−ŷ = 0.167, −0.333, 0.167. SS_res = 0.0278 + 0.111 + 0.0278 = 0.1667.
3. SS_tot = Σ(y−ȳ)² = (−1.333)² + (−0.333)² + (1.667)² = 1.777 + 0.111 + 2.778 = 4.667.
4. R² = 1 − SS_res/SS_tot = 1 − 0.1667/4.667 = 1 − 0.0357 = 0.964.
5. Interpretation: 96.4% of variance explained — excellent fit.
6. Trap: R² = 1 − SS_res/SS_tot, not correlation r (though R² = r² for simple linear regression).
```

**Formula(s):** `bio6-least-squares-fit-calculator` (R²)

**Calculator:** `bio6-least-squares-fit-calculator` — inputs `x=[1,2,3]`, `y=[2,3,5]`, target `R2` → `0.964`.

**Generalized question variations:**
- Different data/fit.
- Interpret R² close to 1 vs 0.

**Common mistakes:** R² vs r confusion; SS_res vs SS_tot swapped.

**Links:** Formula `bio6-least-squares-fit-calculator`; Calculator `bio6-least-squares-fit-calculator`; Worked example `bio6-e-ls-2`.

---

#### `bio6-q-ls-3` — Prediction at new x (hard)

**Question:** Using ŷ = 1.5x + 0.333, predict y at x = 5 and give confidence caveat.

**Generalized problem type:** "Given fit and new x — predict ŷ." Extrapolation/interpolation.

**Generalized problem-solving procedure:**

```
1. ŷ(5) = 1.5×5 + 0.333 = 7.5 + 0.333 = 7.833.
2. x = 5 is outside data range [1,3] → extrapolation (less reliable).
3. Caveat: least-squares assumes linear relationship holds beyond data; biological systems often nonlinear/saturating.
4. Trap: prediction ≠ measured value; report as estimate with uncertainty (SE = σ/√n context).
```

**Formula(s):** `ŷ = m·x + b`; `bio6-least-squares-fit-calculator` (prediction)

**Calculator:** `bio6-least-squares-fit-calculator` — inputs `m = 1.5`, `b = 0.333`, `x_new = 5`, target `y_pred` → `7.833`.

**Generalized question variations:**
- Different x_new (inside/outside range).
- Confidence caveat discussion.

**Common mistakes:** treating prediction as exact; ignoring extrapolation risk.

**Links:** Formula `bio6-least-squares-fit-calculator`; Calculator `bio6-least-squares-fit-calculator`; Worked example `bio6-e-ls-3`.

---

#### `bio6-q-ls-4` — Standard error of the mean (medium)

**Question:** n = 25 measurements, sample σ = 4. Find standard error SE = σ/√n.

**Generalized problem type:** "Given σ and n — find SE." Standard error scaling.

**Generalized problem-solving procedure:**

```
1. SE = σ/√n = 4/√25 = 4/5 = 0.8.
2. Interpretation: mean of 25 measurements estimated to ±0.8 (1 SE).
3. SE ∝ 1/√n: quadrupling n halves SE (diminishing returns).
4. Trap: SE = σ/√n, not σ/n or σ·√n. √n scaling.
```

**Formula(s):** `SE = σ/√n`; `bio6-standard-error-scaling-calculator`

**Calculator:** `bio6-standard-error-scaling-calculator` — inputs `sigma = 4`, `n = 25`, target `SE` → `0.8`.

**Generalized question variations:**
- Different σ, n.
- Scaling: n → 4n halves SE.

**Common mistakes:** σ/n instead of σ/√n; √n direction.

**Links:** Formula `bio6-standard-error-scaling-calculator`; Calculator `bio6-standard-error-scaling-calculator`; Worked example `bio6-e-se-1`.

---

### 2.3 MLP forward pass

**Topic:** `mlp-neural-network` — Multi-layer perceptron forward pass (high priority — Q3, C7)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Linear layer | `bio6-mlp-forward-pass-calculator` | `z = W·x + b` | Pre-activation. |
| Activation | `bio6-mlp-forward-pass-calculator` | `a = σ(z)` | ReLU/sigmoid/tanh post-activation. |
| Layer chain | `bio6-mlp-forward-pass-calculator` | `a⁽ˡ⁺¹⁾ = σ(W⁽ˡ⁾·a⁽ˡ⁾ + b⁽ˡ⁾)` | Forward propagation. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| MLP forward pass | `bio6-mlp-forward-pass-calculator` | a (output), z (pre-activation) | layer-by-layer forward pass |

**Practice questions — deep dives**

#### `bio6-q-mlp-1` — Single neuron forward pass (easy)

**Question:** x = [1, 2], W = [0.5, −0.5], b = 0.1, ReLU. Find z and a.

**Generalized problem type:** "Given x, W, b, activation — find z, a." Single neuron.

**Generalized problem-solving procedure:**

```
1. z = W·x + b = 0.5×1 + (−0.5)×2 + 0.1 = 0.5 − 1 + 0.1 = −0.4.
2. a = ReLU(z) = max(0, −0.4) = 0.
3. Trap: ReLU zeros negative pre-activations; check sign of z before activating.
```

**Formula(s):** `bio6-mlp-forward-pass-calculator`

**Calculator:** `bio6-mlp-forward-pass-calculator` — inputs `x=[1,2]`, `W=[0.5,-0.5]`, `b=0.1`, `activation=ReLU`, target `z` → −0.4, `a` → 0.

**Generalized question variations:**
- Different x, W, b.
- Different activation (sigmoid: a = 1/(1+e^(−z)) ≈ 0.401).

**Common mistakes:** forgetting bias b; ReLU on negative → 0 (not negative value).

**Links:** Formula `bio6-mlp-forward-pass-calculator`; Calculator `bio6-mlp-forward-pass-calculator`; Worked example `bio6-e-mlp-1`.

---

#### `bio6-q-mlp-2` — Two-layer MLP forward pass (medium)

**Question:** x = [1, 0], W1 = [[1,−1],[1,1]], b1 = [0,0], W2 = [1, 1], b2 = 0, ReLU both layers. Find output.

**Generalized problem type:** "Given two-layer weights — forward pass layer by layer." Multi-layer propagation.

**Generalized problem-solving procedure:**

```
1. Layer 1: z1 = W1·x + b1 = [1×1+(−1)×0, 1×1+1×0] = [1, 1]. a1 = ReLU([1,1]) = [1,1].
2. Layer 2: z2 = W2·a1 + b2 = 1×1 + 1×1 + 0 = 2. a2 = ReLU(2) = 2.
3. Output = 2.
4. Trap: pass a1 (activated) to layer 2, not z1 (pre-activation). Dimension check: W2 must match a1 length.
```

**Formula(s):** `bio6-mlp-forward-pass-calculator`

**Calculator:** `bio6-mlp-forward-pass-calculator` — inputs `x=[1,0]`, `W1=[[1,-1],[1,1]]`, `b1=[0,0]`, `W2=[1,1]`, `b2=0`, target `output` → `2`.

**Generalized question variations:**
- Different layer sizes.
- Sigmoid output layer (a2 = σ(2) ≈ 0.881).

**Common mistakes:** passing z instead of a to next layer; dimension mismatch.

**Links:** Formula `bio6-mlp-forward-pass-calculator`; Calculator `bio6-mlp-forward-pass-calculator`; Worked example `bio6-e-mlp-2`.

---

#### `bio6-q-mlp-3` — Parameter count (hard)

**Question:** MLP: input 784, hidden 128, output 10. Count trainable parameters (weights + biases).

**Generalized problem type:** "Given layer sizes — count parameters." Weight+bias arithmetic.

**Generalized problem-solving procedure:**

```
1. Layer 1 (784→128): weights = 784×128 = 100,352; biases = 128. Total = 100,480.
2. Layer 2 (128→10): weights = 128×10 = 1,280; biases = 10. Total = 1,290.
3. Grand total = 100,480 + 1,290 = 101,770 parameters.
4. Trap: count biases (one per output neuron) — forgetting biases undercounts by (128+10)=138.
5. General: params = Σ (inᵢ×outᵢ + outᵢ).
```

**Formula(s):** `params = Σ(in×out + out)`; `bio6-mlp-forward-pass-calculator` (context)

**Calculator:** none directly — HAND CALCULATION.

**Generalized question variations:**
- Different layer sizes.
- With/without biases.

**Common mistakes:** forgetting bias terms; input→hidden vs hidden→output.

**Links:** Formula parameter count; Calculator `bio6-mlp-forward-pass-calculator` (context); Worked example `bio6-e-mlp-3`.

---

#### `bio6-q-mlp-4` — Activation function choice (medium)

**Question:** Compare ReLU, sigmoid, tanh: range, vanishing gradient, use case.

**Generalized problem type:** "Activation comparison." Conceptual.

**Generalized problem-solving procedure:**

```
1. ReLU: range [0,∞), sparse activation, no vanishing gradient for z>0, used hidden layers.
2. Sigmoid: range (0,1), vanishing gradient at extremes, used output (binary classification).
3. Tanh: range (−1,1), zero-centered, vanishing gradient, used hidden (older).
4. Trap: sigmoid/tanh saturate (gradient → 0) for large |z| → vanishing gradient in deep nets; ReLU avoids for z>0.
```

**Formula(s):** `bio6-mlp-forward-pass-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one activation per use case.
- Explain vanishing gradient.

**Common mistakes:** saying sigmoid good for deep hidden layers (vanishing gradient); missing zero-centered advantage of tanh.

**Links:** Theory page mlp-neural-network; Worked example `bio6-e-mlp-1` (activation context).

---

### 2.4 CNN convolution

**Topic:** `cnn-convolution` — CNN convolution arithmetic (high priority — Q4, C5)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Output spatial size | `bio6-cnn-convolution-calculator` | `O = (W − F + 2P)/S + 1` | Output width/height. |
| Parameter count | `bio6-cnn-convolution-calculator` | `params = F×F×C_in×C_out + C_out` | Weights + biases. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| CNN convolution | `bio6-cnn-convolution-calculator` | O, params | output size, parameter count |

**Practice questions — deep dives**

#### `bio6-q-cnn-1` — Output size (easy)

**Question:** Input 28×28, filter 5×5, stride 1, padding 0. Find output size.

**Generalized problem type:** "Given W, F, S, P — find O." Convolution output arithmetic.

**Generalized problem-solving procedure:**

```
1. O = (W − F + 2P)/S + 1 = (28 − 5 + 0)/1 + 1 = 23 + 1 = 24.
2. Output = 24×24.
3. Trap: +1 at the end (number of positions = floor span + 1); 2P not P (padding both sides).
```

**Formula(s):** `bio6-cnn-convolution-calculator`

**Calculator:** `bio6-cnn-convolution-calculator` — inputs `W=28`, `F=5`, `S=1`, `P=0`, target `O` → `24`.

**Generalized question variations:**
- Different W, F, S, P.
- Non-square (H, W separately).

**Common mistakes:** forgetting +1; using P instead of 2P; F vs S in denominator.

**Links:** Formula `bio6-cnn-convolution-calculator`; Calculator `bio6-cnn-convolution-calculator`; Worked example `bio6-e-cnn-1`.

---

#### `bio6-q-cnn-2` — Output size with padding and stride (medium)

**Question:** Input 32×32, filter 3×3, stride 2, padding 1. Find output size.

**Generalized problem type:** "Given W=32, F=3, S=2, P=1 — find O." Strided padded convolution.

**Generalized problem-solving procedure:**

```
1. O = (32 − 3 + 2×1)/2 + 1 = (32 − 3 + 2)/2 + 1 = 31/2 + 1 = 15.5 + 1 → floor first: (31)/2 = 15 (integer division), +1 = 16.
   Actually: (32 − 3 + 2) = 31; 31/2 = 15.5; floor → 15; +1 = 16.
2. Output = 16×16.
3. Trap: integer division/floor before +1; 2P = 2 (padding both sides).
```

**Formula(s):** `bio6-cnn-convolution-calculator`

**Calculator:** `bio6-cnn-convolution-calculator` — inputs `W=32`, `F=3`, `S=2`, `P=1`, target `O` → `16`.

**Generalized question variations:**
- Different stride (S=1 → O = 32; S=2 → O = 16).
- "Same" padding (P = (F−1)/2 → O = W/S).

**Common mistakes:** not flooring 15.5 → 16 wrong (should be 16 via floor(15.5)+1=16; actually (31//2)+1 = 15+1 = 16 ✓); forgetting +1.

**Links:** Formula `bio6-cnn-convolution-calculator`; Calculator `bio6-cnn-convolution-calculator`; Worked example `bio6-e-cnn-2`.

---

#### `bio6-q-cnn-3` — Parameter count (hard)

**Question:** Conv layer: C_in = 3, C_out = 16, filter 3×3. Count parameters.

**Generalized problem type:** "Given C_in, C_out, F — count params." Weight+bias arithmetic.

**Generalized problem-solving procedure:**

```
1. Weights = F×F×C_in×C_out = 3×3×3×16 = 432.
2. Biases = C_out = 16.
3. Total = 432 + 16 = 448 parameters.
4. Trap: independent of input spatial size W (weights shared across positions); count biases (+16).
5. General: params = F×F×C_in×C_out + C_out.
```

**Formula(s):** `bio6-cnn-convolution-calculator`

**Calculator:** `bio6-cnn-convolution-calculator` — inputs `F=3`, `C_in=3`, `C_out=16`, target `params` → `448`.

**Generalized question variations:**
- Different C_in, C_out, F.
- Without biases.

**Common mistakes:** multiplying by W×H (spatial size — wrong, weights shared); forgetting biases.

**Links:** Formula `bio6-cnn-convolution-calculator`; Calculator `bio6-cnn-convolution-calculator`; Worked example `bio6-e-cnn-3`.

---

#### `bio6-q-cnn-4` — "Same" vs "valid" padding (medium)

**Question:** Explain "same" padding vs "valid" padding and their effect on output size.

**Generalized problem type:** "Padding mode comparison." Conceptual.

**Generalized problem-solving procedure:**

```
1. Valid: P = 0 → O = (W − F)/S + 1 (output shrinks).
2. Same: P chosen so O ≈ W/S (output size preserved modulo stride); for S=1, P = (F−1)/2 → O = W.
3. Trade-off: valid loses border information; same preserves spatial dims (good for segmentation, U-Net).
4. Trap: same padding requires odd F for symmetric P = (F−1)/2; even F needs asymmetric padding.
```

**Formula(s):** `bio6-cnn-convolution-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one use case for each.
- Compute P for "same" with F=5, S=1 (P=2).

**Common mistakes:** saying same = P = F (should be (F−1)/2); missing stride effect.

**Links:** Theory page cnn-convolution; Worked example `bio6-e-cnn-1` (padding context).

---

### 2.5 Attention and transformers

**Topic:** `attention-transformer` — Attention, multi-head, softmax (high priority — Q5 context, C9)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Scaled dot-product attention | `bio6-attention-calculator` | `Attention(Q,K,V) = softmax(QKᵀ/√d_k)·V` | Core attention. |
| Softmax | `bio6-attention-calculator` | `softmax(zᵢ) = e^{zᵢ}/Σe^{zⱼ}` | Normalized weights sum to 1. |
| Multi-head | `bio6-multi-head-attention-calculator` | `h heads, each d_k = d_model/h` | Parallel attention heads. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Attention | `bio6-attention-calculator` | attention output, softmax weights | QKᵀ/√d_k then softmax then ×V |
| Multi-head attention | `bio6-multi-head-attention-calculator` | per-head dims, combined output | h heads, d_k = d_model/h |

**Practice questions — deep dives**

#### `bio6-q-attn-1` — Scaled dot-product attention (easy)

**Question:** Q = [1, 0], K = [[1, 0],[0, 1]], V = [[10, 0],[0, 20]], d_k = 2. Find attention output.

**Generalized problem type:** "Given Q, K, V, d_k — find attention output." Scaled dot-product attention.

**Generalized problem-solving procedure:**

```
1. Scores = QKᵀ/√d_k = [1,0]·[[1,0],[0,1]]/√2 = [1, 0]/√2 = [0.707, 0].
2. Softmax([0.707, 0]) = [e^0.707/(e^0.707+1), 1/(e^0.707+1)] = [2.028/3.028, 1/3.028] = [0.670, 0.330].
3. Output = weights·V = 0.670×[10,0] + 0.330×[0,20] = [6.70, 6.60].
4. Trap: scale by √d_k before softmax (prevents large dot-products → saturated softmax).
```

**Formula(s):** `bio6-attention-calculator`

**Calculator:** `bio6-attention-calculator` — inputs `Q=[1,0]`, `K=[[1,0],[0,1]]`, `V=[[10,0],[0,20]]`, `d_k=2`, target `output` → `[6.70, 6.60]`.

**Generalized question variations:**
- Different Q, K, V, d_k.
- Check softmax weights sum to 1.

**Common mistakes:** forgetting √d_k scaling; softmax not summing to 1.

**Links:** Formula `bio6-attention-calculator`; Calculator `bio6-attention-calculator`; Worked example `bio6-e-attn-1`.

---

#### `bio6-q-attn-2` — Softmax properties (medium)

**Question:** softmax([2, 1, 0]). Find weights and verify they sum to 1.

**Generalized problem type:** "Given logits — find softmax." Exponential normalization.

**Generalized problem-solving procedure:**

```
1. e^z = [e², e¹, e⁰] = [7.389, 2.718, 1.0]. Sum = 11.107.
2. softmax = [7.389/11.107, 2.718/11.107, 1.0/11.107] = [0.665, 0.245, 0.090].
3. Sum = 1.0 ✓. Largest logit → largest weight (attention concentrates).
4. Trap: softmax is shift-invariant (softmax(z + c) = softmax(z)); subtract max for numerical stability.
```

**Formula(s):** `bio6-attention-calculator` (softmax)

**Calculator:** `bio6-attention-calculator` — inputs `logits=[2,1,0]`, target `weights` → `[0.665, 0.245, 0.090]`.

**Generalized question variations:**
- Different logits.
- Shift-invariance check.

**Common mistakes:** not normalizing (weights don't sum to 1); missing shift-invariance.

**Links:** Formula softmax; Calculator `bio6-attention-calculator`; Worked example `bio6-e-attn-2`.

---

#### `bio6-q-attn-3` — Multi-head attention dimensions (hard)

**Question:** d_model = 512, h = 8 heads. Find d_k per head and total params of projection matrices (W_Q, W_K, W_V, W_O).

**Generalized problem type:** "Given d_model, h — find per-head dims and param count." Multi-head arithmetic.

**Generalized problem-solving procedure:**

```
1. d_k = d_model / h = 512 / 8 = 64 per head (also d_v = 64).
2. Projection matrices: W_Q, W_K, W_V each d_model × d_model = 512×512 = 262,144 each → 786,432. W_O = 512×512 = 262,144.
3. Total = 4 × 262,144 = 1,048,576 parameters (+ biases if used).
4. Trap: each head has d_k = d_model/h, not d_model/h per matrix — matrices are full d_model×d_model, applied then split into heads.
5. Equivalent computation: h heads of d_k = 64 → total 8×64 = 512 = d_model.
```

**Formula(s):** `bio6-multi-head-attention-calculator`

**Calculator:** `bio6-multi-head-attention-calculator` — inputs `d_model=512`, `h=8`, target `d_k` → `64`, `params` → `1,048,576`.

**Generalized question variations:**
- Different d_model, h.
- With biases (+4×512).

**Common mistakes:** d_k = d_model (not divided by h); counting h separate full matrices (double counting).

**Links:** Formula `bio6-multi-head-attention-calculator`; Calculator `bio6-multi-head-attention-calculator`; Worked example `bio6-e-attn-3`.

---

#### `bio6-q-attn-4` — Self-attention vs cross-attention (medium)

**Question:** Contrast self-attention (encoder) and cross-attention (decoder, e.g., in transformers).

**Generalized problem type:** "Attention mode comparison." Conceptual.

**Generalized problem-solving procedure:**

```
1. Self-attention: Q, K, V all from same sequence → each position attends to all positions in same sequence (encoder, bidirectional context).
2. Cross-attention: Q from decoder (target), K, V from encoder (source) → target attends to source (decoder, e.g., translation attending to encoder).
3. Masked self-attention (decoder): Q, K, V from decoder but future positions masked → autoregressive (can't attend to future).
4. Trap: cross-attention ≠ self-attention — different sources for Q vs K/V.
```

**Formula(s):** `bio6-attention-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one use case for each.
- Explain masking purpose.

**Common mistakes:** confusing cross-attention with self-attention; missing masking in decoder.

**Links:** Theory page attention-transformer; Worked example `bio6-e-attn-1` (self-attention context).

---

### 2.6 Soft-margin SVM

**Topic:** `svm` — Soft-margin SVM (medium priority — C6)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Margin | `bio6-soft-margin-svm-calculator` | `margin = 2/||w||` | Width of separating slab. |
| Soft-margin objective | `bio6-soft-margin-svm-calculator` | `min ½||w||² + C·Σξᵢ` | Trade-off margin vs errors. |
| Support vectors | — | points on margin or misclassified | Define decision boundary. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Soft-margin SVM | `bio6-soft-margin-svm-calculator` | margin, ||w|| | margin = 2/||w|| |

**Practice questions — deep dives**

#### `bio6-q-svm-1` — Margin from w (easy)

**Question:** w = [3, 4]. Find margin = 2/||w||.

**Generalized problem type:** "Given w — find margin." Norm arithmetic.

**Generalized problem-solving procedure:**

```
1. ||w|| = √(3² + 4²) = √25 = 5.
2. margin = 2/||w|| = 2/5 = 0.4.
3. Trap: margin = 2/||w||, not 1/||w|| (factor of 2 = distance between the two margin boundaries).
4. Larger ||w|| → smaller margin (overfitting risk); C controls trade-off.
```

**Formula(s):** `bio6-soft-margin-svm-calculator`

**Calculator:** `bio6-soft-margin-svm-calculator` — inputs `w=[3,4]`, target `margin` → `0.4`.

**Generalized question variations:**
- Different w.
- ||w|| = 1 → margin = 2.

**Common mistakes:** 1/||w|| instead of 2/||w||; norm calculation error.

**Links:** Formula `bio6-soft-margin-svm-calculator`; Calculator `bio6-soft-margin-svm-calculator`; Worked example `bio6-e-svm-1`.

---

#### `bio6-q-svm-2` — C regularization trade-off (medium)

**Question:** Explain effect of C (large vs small) on margin and training errors.

**Generalized problem type:** "C regularization interpretation." Conceptual.

**Generalized problem-solving procedure:**

```
1. Objective: min ½||w||² + C·Σξᵢ (margin maximization + error penalty).
2. Large C: penalize errors heavily → small margin, few training errors (risk overfitting).
3. Small C: allow more errors → larger margin, more training errors (risk underfitting).
4. Trap: C is inverse regularization strength — large C = weak regularization.
```

**Formula(s):** `bio6-soft-margin-svm-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name effect of C → ∞ (hard margin).
- Compare C large vs small.

**Common mistakes:** saying large C = strong regularization (it's inverse); missing over/underfitting direction.

**Links:** Theory page svm; Worked example `bio6-e-svm-1` (margin context).

---

#### `bio6-q-svm-3` — Support vectors (hard)

**Question:** Define support vectors and explain why only they define the decision boundary.

**Generalized problem type:** "Support vector concept." Conceptual.

**Generalized problem-solving procedure:**
```
1. Support vectors: training points on the margin (yᵢ(w·xᵢ+b) = 1) or misclassified (ξᵢ > 0).
2. All other points (yᵢ(w·xᵢ+b) > 1) don't affect the boundary → removing them changes nothing.
3. Decision boundary w·x + b = 0 is a weighted combination of support vectors only (w = Σαᵢyᵢxᵢ, αᵢ = 0 for non-SVs).
4. Trap: non-support vectors are irrelevant to the boundary (given current SVs); adding more non-SVs doesn't change it.
```

**Formula(s):** `w = Σαᵢyᵢxᵢ`; `bio6-soft-margin-svm-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name condition for support vector (y(w·x+b) = 1).
- Explain αᵢ = 0 for non-SVs.

**Common mistakes:** claiming all points matter; missing that α=0 for non-SVs.

**Links:** Theory page svm; Worked example `bio6-e-svm-2`.

---

#### `bio6-q-svm-4` — Kernel trick intuition (medium)

**Question:** Explain the kernel trick: mapping to higher dimensions without explicit computation.

**Generalized problem type:** "Kernel trick mechanism." Conceptual.

**Generalized problem-solving procedure:**
```
1. Linear SVM fails on non-separable data → map φ(x) to higher dimension where separable.
2. Kernel K(xᵢ, xⱼ) = φ(xᵢ)·φ(xⱼ) computed directly in original space (never compute φ explicitly).
3. SVM depends only on dot products xᵢ·xⱼ → replace with K(xᵢ, xⱼ).
4. Example: RBF K = exp(−γ||xᵢ−xⱼ||²) = infinite-dimensional feature space.
5. Trap: kernel must be valid (positive semi-definite, Mercer's condition); not every function is a kernel.
```

**Formula(s):** `K(xᵢ,xⱼ) = φ(xᵢ)·φ(xⱼ)`; `bio6-soft-margin-svm-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one kernel (linear, polynomial, RBF).
- Explain why never compute φ explicitly.

**Common mistakes:** claiming kernel computes φ explicitly; missing Mercer's condition.

**Links:** Theory page svm; Worked example `bio6-e-svm-3`.

---

### 2.7 Training dynamics

**Topic:** `training-dynamics` — Loss curves, early stopping (high priority — Q5 context, C11)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Training loss | `bio6-training-loss-calculator` | L_train(epoch) | Loss on training data over epochs. |
| Validation loss | `bio6-training-loss-calculator` | L_val(epoch) | Loss on held-out validation data. |
| Early stopping gap | `bio6-early-stopping-gap-calculator` | gap = L_train − L_val | Positive gap = overfitting signal. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Training loss | `bio6-training-loss-calculator` | L_train, epoch, trend | training loss curve |
| Early stopping gap | `bio6-early-stopping-gap-calculator` | gap, L_train, L_val | gap = L_train − L_val |

**Practice questions — deep dives**

#### `bio6-q-train-1` — Early stopping gap (easy)

**Question:** Epoch 20: L_train = 0.30, L_val = 0.45. Find gap and interpret.

**Generalized problem type:** "Given L_train, L_val — find gap." Overfitting diagnostic.

**Generalized problem-solving procedure:**

```
1. gap = L_train − L_val = 0.30 − 0.45 = −0.15.
2. Negative gap → L_val > L_train → validation loss higher than training → overfitting (model memorizing train, generalizing poorly).
3. Magnitude |gap| = 0.15 — substantial overfitting signal.
4. Trap: gap = train − val (not val − train). Positive gap = underfitting (train worse than val, rare); negative = overfitting (common).
   Actually convention: many define gap = val − train (positive = overfitting). Check the convention used in the course/calculator. Here we use gap = L_train − L_val, so negative = overfitting.
   To avoid confusion: state which loss is bigger and interpret directly.
5. Stop training when gap indicates overfitting or val loss starts rising.
```

**Formula(s):** `bio6-early-stopping-gap-calculator`

**Calculator:** `bio6-early-stopping-gap-calculator` — inputs `L_train=0.30`, `L_val=0.45`, target `gap` → `−0.15` (overfitting).

**Generalized question variations:**
- Different L_train, L_val.
- gap = 0 → train = val (good fit, no over/under signal).

**Common mistakes:** gap sign convention; not stating interpretation.

**Links:** Formula `bio6-early-stopping-gap-calculator`; Calculator `bio6-early-stopping-gap-calculator`; Worked example `bio6-e-train-1`.

---

#### `bio6-q-train-2` — Early stopping epoch selection (medium)

**Question:** Val loss decreases until epoch 15 then increases; train loss keeps decreasing. Where to stop?

**Generalized problem type:** "Given val loss curve — pick stopping epoch." Early stopping rule.

**Generalized problem-solving procedure:**

```
1. Stop at epoch where validation loss is minimum (epoch 15) — best generalization.
2. Continuing → train loss ↓ but val loss ↑ = overfitting.
3. Early stopping: freeze weights at best val epoch, don't train to convergence on train.
4. Trap: don't stop at min train loss (always last epoch); stop at min val loss.
5. Patience: wait N epochs after val minimum before stopping (avoid noisy early stop).
```

**Formula(s):** `bio6-training-loss-calculator`, `bio6-early-stopping-gap-calculator` (context)

**Calculator:** none directly — read curve / HAND CALCULATION.

**Generalized question variations:**
- Different curve shape.
- Patience parameter discussion.

**Common mistakes:** stopping at min train loss; ignoring patience/noise.

**Links:** Formula `bio6-training-loss-calculator`; Calculator `bio6-training-loss-calculator`; Worked example `bio6-e-train-2`.

---

#### `bio6-q-train-3` — Overfitting vs underfitting diagnosis (hard)

**Question:** Given train loss and val loss curves, diagnose overfitting, underfitting, or good fit.

**Generalized problem type:** "Curve diagnosis." Pattern recognition.

**Generalized problem-solving procedure:**

```
1. Overfitting: train loss ↓↓, val loss ↓ then ↑ (diverges); gap large (val ≫ train).
2. Underfitting: both train and val loss high and flat (model too simple); gap small.
3. Good fit: both decrease and plateau together; val ≈ train; gap small.
4. Action: overfitting → early stopping, regularization, more data, simpler model. Underfitting → more complex model, more features, train longer.
5. Trap: high train + high val = underfitting (not overfitting); low train + high val = overfitting.
```

**Formula(s):** `bio6-training-loss-calculator`, `bio6-early-stopping-gap-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual curve reading.

**Generalized question variations:**
- Name one remedy per diagnosis.
- Sketch expected curves for each case.

**Common mistakes:** misdiagnosing underfitting as overfitting; wrong remedy.

**Links:** Theory page training-dynamics; Worked example `bio6-e-train-1` (overfitting context).

---

#### `bio6-q-train-4` — Learning curve and data size (medium)

**Question:** Explain how training set size affects train/val loss and overfitting.

**Generalized problem type:** "Data size effect." Conceptual.

**Generalized problem-solving procedure:**
```
1. More training data → lower val loss, less overfitting (model sees more variation, harder to memorize).
2. Train loss may ↑ slightly with more data (harder to fit all), val loss ↓.
3. Learning curve: val loss plateaus as data →∞ (Bayes error / irreducible error).
4. Trap: more data helps overfitting but not underfitting (model capacity issue).
```

**Formula(s):** none — conceptual.

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Describe learning curve shape.
- Distinguish overfit remedy (data) vs underfit remedy (capacity).

**Common mistakes:** saying more data fixes underfitting.

**Links:** Theory page training-dynamics; Worked example `bio6-e-train-2` (curve context).

---

### 2.8 Genetic circuits

**Topic:** `genetic-circuits` — Circuit success probability (medium priority — C12)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Circuit success | `bio6-circuit-success-probability-calculator` | `P(success) = ∏ p_i` | Independent components all succeed. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Circuit success probability | `bio6-circuit-success-probability-calculator` | P, p_i | P = p₁×p₂×...×pₙ |

**Practice questions — deep dives**

#### `bio6-q-circuit-1` — Circuit success probability (easy)

**Question:** Circuit with 3 independent parts, each works with p = 0.9. Find P(all work).

**Generalized problem type:** "Given component probabilities — find joint success." Independent product.

**Generalized problem-solving procedure:**

```
1. P(all work) = p₁×p₂×p₃ = 0.9³ = 0.729.
2. Trap: independent → multiply; NOT average (0.9) or sum (2.7 > 1 invalid).
3. Adding parts reduces reliability (0.9³ = 0.729 < 0.9).
```

**Formula(s):** `bio6-circuit-success-probability-calculator`

**Calculator:** `bio6-circuit-success-probability-calculator` — inputs `p=[0.9,0.9,0.9]`, target `P` → `0.729`.

**Generalized question variations:**
- Different p values, different n.
- P(at least one works) = 1 − ∏(1−p_i) (complement).

**Common mistakes:** averaging instead of multiplying; P > 1 error from summing.

**Links:** Formula `bio6-circuit-success-probability-calculator`; Calculator `bio6-circuit-success-probability-calculator`; Worked example `bio6-e-circuit-1`.

---

#### `bio6-q-circuit-2` — Reliability vs number of parts (medium)

**Question:** p = 0.99 per part. Find P(all work) for n = 1, 10, 100 parts.

**Generalized problem type:** "Given p, varying n — show decay." Exponential decay of reliability.

**Generalized problem-solving procedure:**
```
1. P(n) = 0.99ⁿ. n=1: 0.99. n=10: 0.904. n=100: 0.366.
2. Reliability decays exponentially with n even for high per-part p.
3. Trap: 0.99^100 = 0.366 — not ~1. Compound effect strong.
```

**Formula(s):** `bio6-circuit-success-probability-calculator`

**Calculator:** `bio6-circuit-success-probability-calculator` — inputs `p=0.99`, `n=100`, target `P` → `0.366`.

**Generalized question variations:**
- Different p, n.
- Solve for n given target P (n = log(P)/log(p)).

**Common mistakes:** linear decay assumption (1 − 0.01×n); underestimating compound decay.

**Links:** Formula `bio6-circuit-success-probability-calculator`; Calculator `bio6-circuit-success-probability-calculator`; Worked example `bio6-e-circuit-2`.

---

#### `bio6-q-circuit-3` — Redundancy improves reliability (hard)

**Question:** Two redundant copies (each p = 0.9), circuit works if ≥1 works. Find P(system works).

**Generalized problem type:** "Given redundant components — find system reliability." Parallel reliability.

**Generalized problem-solving procedure:**
```
1. P(system works) = 1 − P(both fail) = 1 − (1−0.9)² = 1 − 0.01 = 0.99.
2. Redundancy: 0.99 > 0.9 (single copy) — parallel redundancy improves reliability.
3. Trap: series (all must work) multiplies p's (decreases reliability); parallel (≥1 works) uses 1−∏(1−p) (increases).
4. General: parallel n copies: P = 1 − (1−p)ⁿ.
```

**Formula(s):** `P_parallel = 1 − ∏(1−p_i)`; `bio6-circuit-success-probability-calculator` (context)

**Calculator:** none directly — HAND CALCULATION.

**Generalized question variations:**
- Different p, n redundant copies.
- Series vs parallel comparison.

**Common mistakes:** multiplying p for parallel (that's series); using 1−∏p instead of 1−∏(1−p).

**Links:** Theory page genetic-circuits; Worked example `bio6-e-circuit-1` (series context).

---

#### `bio6-q-circuit-4` — Series vs parallel reliability (medium)

**Question:** Contrast series (all must work) vs parallel (≥1 works) reliability architectures.

**Generalized problem type:** "Architecture comparison." Conceptual.

**Generalized problem-solving procedure:**
```
1. Series: P = ∏ p_i — reliability decreases with parts; chain is only as strong as weakest link.
2. Parallel: P = 1 − ∏(1−p_i) — reliability increases with redundancy; fails only if all fail.
3. Hybrid: series of parallel blocks — combine both.
4. Trap: series multiplies (decays); parallel complements (improves); don't mix up.
```

**Formula(s):** series `P = ∏p_i`; parallel `P = 1 − ∏(1−p_i)`; `bio6-circuit-success-probability-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one biological example of each (metabolic pathway = series; backup gene = parallel).
- Compare scaling with n.

**Common mistakes:** mixing series/parallel formulas.

**Links:** Theory page genetic-circuits; Worked example `bio6-e-circuit-2` (parallel context).

---

### 2.9 Diffusion models

**Topic:** `diffusion-models` — Forward/reverse diffusion (medium priority — Q5 context)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Forward diffusion | `bio6-forward-diffusion-calculator` | `q(x_t\|x_0) = N(x_t; √(1−β_t)·x_{t-1}, β_t·I)` | Gradual noise addition. |
| Reverse step | `bio6-reverse-diffusion-step-calculator` | `p_θ(x_{t-1}\|x_t) = N(x_{t-1}; μ_θ(x_t,t), σ_t²·I)` | Learned denoising. |

**Calculator**

| Calculator | ID | Variables solved for | Equations |
|---|---|---|---|
| Forward diffusion | `bio6-forward-diffusion-calculator` | x_t mean/variance | forward noise step |
| Reverse diffusion step | `bio6-reverse-diffusion-step-calculator` | x_{t-1} parameters | reverse denoising step |

**Practice questions — deep dives**

#### `bio6-q-diff-1` — Forward diffusion one step (easy)

**Question:** x_0 = 0, β_t = 0.1. Find mean and variance of x_1 under forward diffusion.

**Generalized problem type:** "Given x_0, β_t — find x_t distribution." Forward step.

**Generalized problem-solving procedure:**
```
1. x_t = √(1−β_t)·x_{t-1} + √β_t·ε, ε ~ N(0,I).
   Mean: √(1−0.1)×0 = 0. Variance: β_t = 0.1.
   Closed form: x_t ~ N(√ᾱ_t·x_0, (1−ᾱ_t)I) where ᾱ_t = ∏(1−β).
2. For t=1: mean 0, variance 0.1.
3. Trap: closed form uses ᾱ_t (cumulative product), not just β_t, for t > 1.
```

**Formula(s):** `bio6-forward-diffusion-calculator`

**Calculator:** `bio6-forward-diffusion-calculator` — inputs `x_0=0`, `beta=0.1`, `t=1`, target `mean` → `0`, `variance` → `0.1`.

**Generalized question variations:**
- Different x_0, β, t.
- Closed form for t > 1.

**Common mistakes:** using β_t directly for t>1 (need cumulative ᾱ_t); sign of mean (shrinks toward 0).

**Links:** Formula `bio6-forward-diffusion-calculator`; Calculator `bio6-forward-diffusion-calculator`; Worked example `bio6-e-diff-1`.

---

#### `bio6-q-diff-2` — Closed-form forward diffusion (medium)

**Question:** x_0 = 5, β_t = 0.1 constant, t = 10. Find mean and std of x_10 (closed form).

**Generalized problem type:** "Given x_0, β, t — find closed-form x_t." Cumulative diffusion.

**Generalized problem-solving procedure:**
```
1. ᾱ_t = (1−β)^t = 0.9^10 = 0.349.
2. mean = √ᾱ_t·x_0 = √0.349 × 5 = 0.591 × 5 = 2.95.
3. variance = 1 − ᾱ_t = 1 − 0.349 = 0.651; std = √0.651 = 0.807.
4. x_10 ~ N(2.95, 0.651).
5. Trap: mean shrinks by √ᾱ_t (not (1−β)^t); variance grows to 1−ᾱ_t.
6. As t → ∞: ᾱ_t → 0, mean → 0, variance → 1 (pure noise).
```

**Formula(s):** `bio6-forward-diffusion-calculator` (closed form)

**Calculator:** `bio6-forward-diffusion-calculator` — inputs `x_0=5`, `beta=0.1`, `t=10`, target `mean` → `2.95`, `std` → `0.807`.

**Generalized question variations:**
- Different x_0, β, t.
- t → ∞ limit.

**Common mistakes:** mean = (1−β)^t × x_0 (wrong, should be √ᾱ_t); variance = β_t (wrong for t>1, need 1−ᾱ_t).

**Links:** Formula `bio6-forward-diffusion-calculator`; Calculator `bio6-forward-diffusion-calculator`; Worked example `bio6-e-diff-2`.

---

#### `bio6-q-diff-3` — Reverse diffusion step (hard)

**Question:** Given μ_θ(x_t, t) and σ_t, sample x_{t-1} from reverse step.

**Generalized problem type:** "Given reverse parameters — sample previous step." Reverse denoising.

**Generalized problem-solving procedure:**
```
1. p_θ(x_{t-1}|x_t) = N(μ_θ(x_t,t), σ_t²I).
2. Sample: x_{t-1} = μ_θ + σ_t·ε, ε ~ N(0,I).
3. Deterministic (DDIM-like): x_{t-1} = μ_θ (no noise).
4. Trap: reverse step denoises (moves toward cleaner x_{t-1}); μ_θ is learned by the network.
5. Iterating t→t−1→...→0 generates sample from noise.
```

**Formula(s):** `bio6-reverse-diffusion-step-calculator`

**Calculator:** `bio6-reverse-diffusion-step-calculator` — inputs `mu_theta=...`, `sigma_t=...`, target `x_prev` → sampled/denoised value.

**Generalized question variations:**
- Deterministic vs stochastic sampling.
- Iterate multiple steps.

**Common mistakes:** thinking reverse adds noise (it removes noise); missing ε sampling.

**Links:** Formula `bio6-reverse-diffusion-step-calculator`; Calculator `bio6-reverse-diffusion-step-calculator`; Worked example `bio6-e-diff-3`.

---

#### `bio6-q-diff-4` — Forward vs reverse diffusion (medium)

**Question:** Contrast forward (noising) and reverse (denoising) diffusion.

**Generalized problem type:** "Process comparison." Conceptual.

**Generalized problem-solving procedure:**
```
1. Forward: fixed, no parameters, x_0 → noise (Gaussian), q(x_t|x_0), variance schedule β_t.
2. Reverse: learned, p_θ(x_{t-1}|x_t), noise → x_0, network predicts noise/mean.
3. Training: network learns to reverse the fixed forward process (score matching / noise prediction).
4. Generation: start from pure noise, run reverse steps T→0 → sample.
5. Trap: forward is fixed (no learning), reverse is learned (neural network).
```

**Formula(s):** `bio6-forward-diffusion-calculator`, `bio6-reverse-diffusion-step-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name training objective (noise prediction).
- Explain generation from noise.

**Common mistakes:** saying both are learned (forward is fixed); missing generation direction.

**Links:** Theory page diffusion-models; Worked example `bio6-e-diff-1` (forward context).

---

### 2.10 Structure scoring

**Topic:** `structure-score` — Biomolecular structure scoring (medium priority — C10)

**Theory formulas**

| Formula | ID | Equation | Summary |
|---|---|---|---|
| Structure score | `bio6-structure-score-calculator` | score = Σ terms (energy + geometry) | Quality of predicted structure. |

**Calculator:** `bio6-structure-score-calculator`

**Practice questions — deep dives**

#### `bio6-q-structure-1` — Structure score interpretation (easy)

**Question:** A predicted protein structure has score −12.5 (lower = better). Compare to another at −9.3.

**Generalized problem type:** "Given scores — compare quality." Lower = better (energy-like).

**Generalized problem-solving procedure:**
```
1. Score −12.5 < −9.3 → first structure better (lower energy/score = more stable).
2. Trap: direction of "better" depends on convention — here lower is better (energy-like). Check convention.
3. Absolute score meaningless without reference; relative comparison matters.
```

**Formula(s):** `bio6-structure-score-calculator` (context)

**Calculator:** `bio6-structure-score-calculator` — inputs `score1=-12.5`, `score2=-9.3`, target `better` → structure 1.

**Generalized question variations:**
- Different scores.
- Convention check (lower vs higher better).

**Common mistakes:** assuming higher = better without checking convention.

**Links:** Formula `bio6-structure-score-calculator`; Calculator `bio6-structure-score-calculator`; Worked example `bio6-e-structure-1`.

---

#### `bio6-q-structure-2` — Structure score components (medium)

**Question:** Name components of a structure score (energy, geometry, solvation).

**Generalized problem type:** "Score components." Conceptual enumeration.

**Generalized problem-solving procedure:**
```
1. Terms: bond/angle geometry, van der Waals, electrostatics, solvation (implicit), torsion angles, residue contacts.
2. Weighted sum → total score; optimize to find lowest-energy (native-like) structure.
3. Trap: score is approximate (force-field limited); lowest computed ≠ guaranteed native.
```

**Formula(s):** `score = Σ wᵢ·termᵢ`; `bio6-structure-score-calculator` (context)

**Calculator:** none — HAND CALCULATION / conceptual.

**Generalized question variations:**
- Name one component per category (bonded, non-bonded, solvation).
- Explain why approximate.

**Common mistakes:** claiming score exactly equals physical energy.

**Links:** Theory page structure-score; Worked example `bio6-e-structure-1` (score context).

---

## 3. Calculator coverage matrix

| Calculator ID | Name | Topics | Variables solved for | Exam questions covered |
|---|---|---|---|---|
| `bio6-genome-information-calculator` | Genome information content | genome-information | I, L, bits/base | Q1, q-info-1..3 |
| `bio6-least-squares-fit-calculator` | Least-squares fit | least-squares | m, b, R² | Q2, q-ls-1..3 |
| `bio6-mlp-forward-pass-calculator` | MLP forward pass | mlp-neural-network | z, a (layer output) | Q3, q-mlp-1..3 |
| `bio6-cnn-convolution-calculator` | CNN convolution | cnn-convolution | O, params | Q4, q-cnn-1..3 |
| `bio6-training-loss-calculator` | Training loss | training-dynamics | L_train | Q5 context, q-train-1..2 |
| `bio6-early-stopping-gap-calculator` | Early stopping gap | training-dynamics | gap | Q5 context, q-train-1..2 |
| `bio6-attention-calculator` | Scaled dot-product attention | attention-transformer | output, softmax weights | q-attn-1..2 |
| `bio6-multi-head-attention-calculator` | Multi-head attention | attention-transformer | d_k, params | q-attn-3 |
| `bio6-soft-margin-svm-calculator` | Soft-margin SVM | svm | margin, ||w|| | q-svm-1 |
| `bio6-circuit-success-probability-calculator` | Circuit success probability | genetic-circuits | P(success) | q-circuit-1..2 |
| `bio6-forward-diffusion-calculator` | Forward diffusion | diffusion-models | mean, variance | q-diff-1..2 |
| `bio6-reverse-diffusion-step-calculator` | Reverse diffusion step | diffusion-models | x_{t-1} | q-diff-3 |
| `bio6-structure-score-calculator` | Structure score | structure-score | score | q-structure-1 |
| `bio6-standard-error-scaling-calculator` | Standard error scaling | least-squares | SE | q-ls-4 |

**Calculators with full exam-question coverage:** bio6-genome-information, bio6-least-squares-fit, bio6-mlp-forward-pass, bio6-cnn-convolution, bio6-training-loss, bio6-early-stopping-gap, bio6-attention, bio6-multi-head-attention, bio6-soft-margin-svm, bio6-circuit-success-probability, bio6-forward-diffusion, bio6-reverse-diffusion-step, bio6-structure-score, bio6-standard-error-scaling.

**Calculators with partial coverage:** none — all 14 map to at least one quantitative topic.

---

## 4. Calculator verification gap analysis

### 4.1 Questions fully solvable by calculator

| Question | Calculator | Variables needed |
|---|---|---|
| q-info-1 | bio6-genome-information | L=5e6, A=4 → I |
| q-info-2 | bio6-genome-information | A=4 → 2 bits/base; A=20 → 4.32 bits/aa |
| q-ls-1 | bio6-least-squares-fit | points → m=1.5, b=0.333 |
| q-ls-2 | bio6-least-squares-fit | points → R²=0.964 |
| q-ls-3 | bio6-least-squares-fit | m, b, x_new → y_pred |
| q-ls-4 | bio6-standard-error-scaling | σ=4, n=25 → SE=0.8 |
| q-mlp-1 | bio6-mlp-forward-pass | x, W, b → z=−0.4, a=0 |
| q-mlp-2 | bio6-mlp-forward-pass | two-layer → output=2 |
| q-cnn-1 | bio6-cnn-convolution | W=28,F=5,S=1,P=0 → O=24 |
| q-cnn-2 | bio6-cnn-convolution | W=32,F=3,S=2,P=1 → O=16 |
| q-cnn-3 | bio6-cnn-convolution | F=3,Cin=3,Cout=16 → params=448 |
| q-attn-1 | bio6-attention | Q,K,V,d_k → output |
| q-attn-2 | bio6-attention | logits → softmax weights |
| q-attn-3 | bio6-multi-head-attention | d_model=512,h=8 → d_k=64, params |
| q-svm-1 | bio6-soft-margin-svm | w=[3,4] → margin=0.4 |
| q-circuit-1 | bio6-circuit-success-probability | p=[0.9]×3 → P=0.729 |
| q-circuit-2 | bio6-circuit-success-probability | p=0.99, n=100 → P=0.366 |
| q-diff-1 | bio6-forward-diffusion | x_0=0,β=0.1,t=1 → mean=0,var=0.1 |
| q-diff-2 | bio6-forward-diffusion | x_0=5,β=0.1,t=10 → mean=2.95,std=0.807 |
| q-diff-3 | bio6-reverse-diffusion-step | μ,σ → x_prev |
| q-structure-1 | bio6-structure-score | scores → better |
| q-train-1 | bio6-early-stopping-gap | L_train=0.30,L_val=0.45 → gap=−0.15 |

### 4.2 Questions with NO calculator (hand calculation or conceptual only)

| ID | Topic | Why no calculator applies |
|---|---|---|
| q-info-3 | genome-information | Shannon entropy — hand calc. |
| q-info-4 | genome-information | Scale comparison — conceptual. |
| q-mlp-3 | mlp-neural-network | Parameter count — hand arithmetic. |
| q-mlp-4 | mlp-neural-network | Activation comparison — conceptual. |
| q-cnn-4 | cnn-convolution | Padding modes — conceptual. |
| q-attn-4 | attention-transformer | Self vs cross attention — conceptual. |
| q-svm-2 | svm | C regularization — conceptual. |
| q-svm-3 | svm | Support vectors — conceptual. |
| q-svm-4 | svm | Kernel trick — conceptual. |
| q-train-2 | training-dynamics | Early stopping epoch — curve reading. |
| q-train-3 | training-dynamics | Over/underfit diagnosis — conceptual. |
| q-train-4 | training-dynamics | Data size effect — conceptual. |
| q-circuit-3 | genetic-circuits | Parallel reliability — hand calc. |
| q-circuit-4 | genetic-circuits | Series vs parallel — conceptual. |
| q-diff-4 | diffusion-models | Forward vs reverse — conceptual. |
| q-structure-2 | structure-score | Score components — conceptual. |

**Total: 17 of 41 practice questions have no direct calculator equivalent.**

### 4.3 Recommendations

- All five quantitative exam bullets (Q1–Q5) map to calculators — coverage complete.
- `bio6-mlp-forward-pass-calculator` could add parameter-count mode to cover q-mlp-3 directly.
- Conceptual questions intentionally lack calculators — test mechanism understanding.

---

## 5. Worked problem workflows — by question type

### Workflow A — Genome information content

**Applies to:** q-info-1, q-info-2, q-info-3 (uniform part), q-info-4.

**Formulas:** `I = L × log₂(A)`, A=4 → 2 bits/base; Shannon H = −Σpᵢlog₂pᵢ (biased).

**Calculator:** `bio6-genome-information-calculator`.

**Step-by-step:**

```
1. I = L × log₂(A); DNA A=4 → 2 bits/base; I = 2L.
2. bytes = bits / 8.
3. Biased: H = −Σpᵢlog₂pᵢ per base (≤ 2); total = H × L.
4. Trap: 2 bits/base not 4; bits vs bytes (÷8); log₂ not ln.
```

**Traps:** bits/base value; bits→bytes; log base.

---

### Workflow B — Least-squares fit

**Applies to:** q-ls-1, q-ls-2, q-ls-3.

**Formulas:** m = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)²; b = ȳ − m·x̄; R² = 1 − SS_res/SS_tot; ŷ = m·x + b.

**Calculator:** `bio6-least-squares-fit-calculator`.

**Step-by-step:**

```
1. m, b from sums; line passes through (x̄, ȳ) — sanity check.
2. R² = 1 − SS_res/SS_tot (variance explained).
3. Predict ŷ = m·x_new + b; note interpolation vs extrapolation.
4. Trap: arithmetic in sums; R² ≠ r.
```

**Traps:** sum arithmetic; R² vs r; (x̄,ȳ) check.

---

### Workflow C — Standard error

**Applies to:** q-ls-4.

**Formulas:** SE = σ/√n; SE ∝ 1/√n.

**Calculator:** `bio6-standard-error-scaling-calculator`.

**Step-by-step:**

```
1. SE = σ/√n.
2. Quadruple n → halve SE.
3. Trap: √n not n; SE of mean not σ itself.
```

**Traps:** √n scaling; SE vs σ.

---

### Workflow D — MLP forward pass

**Applies to:** q-mlp-1, q-mlp-2.

**Formulas:** z = W·x + b; a = σ(z); layer-by-layer (a⁽ˡ⁾ → z⁽ˡ⁺¹⁾ → a⁽ˡ⁺¹⁾).

**Calculator:** `bio6-mlp-forward-pass-calculator`.

**Step-by-step:**

```
1. z = Wx + b per layer.
2. a = σ(z) (ReLU/sigmoid/tanh).
3. Feed a (not z) to next layer; dimension check.
4. Trap: ReLU negatives → 0; bias not forgotten.
```

**Traps:** z vs a passed forward; ReLU sign; bias.

---

### Workflow E — MLP parameter count

**Applies to:** q-mlp-3.

**Formulas:** params = Σ(in×out + out).

**Step-by-step:**

```
1. per layer: weights = in×out, biases = out.
2. Sum across layers.
3. Trap: include biases; input→hidden and hidden→output both counted.
```

**Traps:** bias terms; both layer types.

---

### Workflow F — CNN output size

**Applies to:** q-cnn-1, q-cnn-2.

**Formulas:** O = (W − F + 2P)/S + 1 (floor division).

**Calculator:** `bio6-cnn-convolution-calculator`.

**Step-by-step:**

```
1. O = (W − F + 2P)/S + 1; floor the division, then +1.
2. 2P = padding both sides.
3. Trap: +1; 2P not P; F vs S; floor before +1.
```

**Traps:** +1; 2P; floor; F vs S.

---

### Workflow G — CNN parameter count

**Applies to:** q-cnn-3.

**Formulas:** params = F×F×C_in×C_out + C_out.

**Calculator:** `bio6-cnn-convolution-calculator`.

**Step-by-step:**

```
1. Weights = F×F×C_in×C_out (shared across spatial positions — don't multiply by W×H).
2. Biases = C_out.
3. Trap: spatial size irrelevant to param count; include biases.
```

**Traps:** spatial size not multiplied; biases.

---

### Workflow H — Scaled dot-product attention

**Applies to:** q-attn-1, q-attn-2.

**Formulas:** scores = QKᵀ/√d_k; weights = softmax(scores); output = weights·V.

**Calculator:** `bio6-attention-calculator`.

**Step-by-step:**

```
1. Scale by √d_k before softmax.
2. softmax weights sum to 1.
3. Output = weighted sum of V rows.
4. Trap: √d_k scaling; softmax normalization.
```

**Traps:** √d_k; softmax sums to 1.

---

### Workflow I — Multi-head attention dimensions

**Applies to:** q-attn-3.

**Formulas:** d_k = d_model/h; params = 4×d_model² (+ biases).

**Calculator:** `bio6-multi-head-attention-calculator`.

**Step-by-step:**

```
1. d_k = d_model/h per head.
2. Projection matrices full d_model×d_model (Q,K,V,O = 4 matrices).
3. Trap: d_k divided by h; matrices not h× full (don't double count).
```

**Traps:** d_k = d_model/h; 4 matrices not h matrices.

---

### Workflow J — Soft-margin SVM margin

**Applies to:** q-svm-1.

**Formulas:** margin = 2/||w||; ||w|| = √(Σwᵢ²).

**Calculator:** `bio6-soft-margin-svm-calculator`.

**Step-by-step:**

```
1. ||w|| = norm; margin = 2/||w|| (factor 2 = two boundaries).
2. Larger ||w|| → smaller margin.
3. Trap: 2/||w|| not 1/||w||.
```

**Traps:** factor of 2; norm.

---

### Workflow K — Circuit success probability

**Applies to:** q-circuit-1, q-circuit-2, q-circuit-3 (series), q-circuit-4 (context).

**Formulas:** series P = ∏p_i; parallel P = 1 − ∏(1−p_i).

**Calculator:** `bio6-circuit-success-probability-calculator`.

**Step-by-step:**

```
1. Series (all must work): P = ∏ p_i (decays with n).
2. Parallel (≥1 works): P = 1 − ∏(1−p_i) (improves with redundancy).
3. Trap: don't mix series/parallel; parallel uses 1−p failure complement.
```

**Traps:** series vs parallel; complement formula.

---

### Workflow L — Forward diffusion (closed form)

**Applies to:** q-diff-1, q-diff-2.

**Formulas:** x_t ~ N(√ᾱ_t·x_0, (1−ᾱ_t)I); ᾱ_t = ∏(1−β); one-step: mean=√(1−β)·x_{t-1}, var=β.

**Calculator:** `bio6-forward-diffusion-calculator`.

**Step-by-step:**

```
1. One step (t=1): mean = √(1−β)·x_0, var = β.
2. Closed form (t>1): ᾱ_t = (1−β)^t; mean = √ᾱ_t·x_0; var = 1−ᾱ_t.
3. Trap: mean uses √ᾱ_t not ᾱ_t; var = 1−ᾱ_t not β for t>1.
```

**Traps:** √ᾱ_t vs ᾱ_t; cumulative vs one-step.

---

### Workflow M — Reverse diffusion step

**Applies to:** q-diff-3.

**Formulas:** x_{t-1} = μ_θ(x_t,t) + σ_t·ε (stochastic) or μ_θ (deterministic).

**Calculator:** `bio6-reverse-diffusion-step-calculator`.

**Step-by-step:**

```
1. Sample from N(μ_θ, σ_t²I): x_{t-1} = μ_θ + σ_t·ε.
2. Deterministic: x_{t-1} = μ_θ.
3. Trap: reverse removes noise (denoises), doesn't add.
```

**Traps:** denoising direction; ε sampling.

---

### Workflow N — Conceptual / mechanism questions

**Applies to:** q-info-4, q-mlp-4, q-cnn-4, q-attn-4, q-svm-2..4, q-train-2..4, q-circuit-4, q-diff-4, q-structure-2.

**Step-by-step:**

```
1. Lead with named mechanism/process.
2. Cause → mechanism → consequence. Three labelled steps.
3. One concrete example per comparison side.
4. State assumptions explicitly.
5. For "why": mathematical principle → computational consequence → example.
```

**Traps:** overclaiming; missing direction (over/underfitting); convention dependence.

---

## 6. How to use this document in the exam

1. **Identify the question type** using Workflows A–N above.
2. **Locate the topic** and read its per-topic section (Section 2) for exact formulas and calculator.
3. **Match to a practice question** with the same ID pattern (e.g., `bio6-q-cnn-1`) and follow its worked walkthrough as a template.
4. **Use the calculator** listed in the coverage matrix for the arithmetic; do interpretation and mechanism reasoning by hand.
5. **Check the traps list** in Section 1 before finalising any numerical answer.

---

## Source files read (not modified)

- `src/bio6/module.json` — module metadata, priorities, exam structure, sources
- `src/bio6/source-items.json` — all practice questions, worked examples, sources
- `src/bio6/topics.json` — topic spine with formula/calculator/example mappings and exam IDs
- `src/bio6/calculators.js` — all 14 calculator registrations
- Individual calculator implementations under `src/bio6/calculators/`
- Simulation implementations under `src/bio6/sims/`