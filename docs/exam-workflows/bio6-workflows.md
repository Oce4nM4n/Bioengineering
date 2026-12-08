# BIO6 — Exam Problem-Solving Workflows

**Module:** BIO6 — AI and big data in biology
**Status:** definitive exam-prep guide (derived only from `src/bio6/`)
**Constraint honoured:** no source file was modified. This document is new documentation only.

---

## How to use this document

1. Read the module overview (Section 1) to fix scope and priority.
2. For each topic you are revising, work the per-topic section in order: theory formulas → calculators → practice questions → general procedure → worked-example walkthrough.
3. Use the calculator coverage matrix (Section 12) to pick the right tool for a question, and the gaps section (Section 13) to see what no calculator can answer — those must be memorised and reasoned through by hand.
4. Section 14 gives the step-by-step procedures for each exam question type (multiple choice, conceptual, combination, interpretation, calculation).

The BIO6 exam has **no arithmetic**: of the 16 listed items, 9 are multiple choice, 6 conceptual and 1 discussion, and none asks for a calculation, derivation or any arithmetic. The drilling target is reading the CASP/GDT bars and the loss curves, not computing from them. Calculators and worked examples exist so you can verify mechanisms and build number sense; on the exam itself you quote memorised constants and read figures.

---

## 1. Module overview

| Item | Count | Notes |
|------|-------|-------|
| Module code | BIO6 | "AI and big data in biology" |
| Topics | 10 | tiers high / medium / low |
| Topics at high priority | 5 | protein-structure-prediction, model-training-and-validation, ml-foundations-and-methods, omics-and-big-data, neural-networks-for-biology |
| Topics at medium priority | 4 | ai-in-biology-framing, transformers-and-attention, quantum-computing-ethics-and-outlook, diffusion-and-generative-models |
| Topics at low priority | 1 | de-novo-design-and-therapeutics |
| Distinct formulas | ~20 | two or three per topic |
| Calculators | 14 | one or more per topic except de-novo-design |
| Practice questions | 40 | four per topic, `bio6-q-{topic}-{1-4}` |
| Worked examples | 30 | three per topic, `bio6-e-{topic}-{1-3}` |
| Exam items | 16 | 9 MC, 6 conceptual, 1 discussion (E1–E16) |
| Live polls (Vevox) | 14 | P01–P14; several never rendered, no arithmetic |
| Arithmetic on the exam | 0 | numbers are memorised constants with units |

### Topic map (tiered)

| # | Topic id | Title | Tier | Exam items | Practice ids | Calculator ids |
|---|----------|-------|------|------------|--------------|----------------|
| 1 | `ai-in-biology-framing` | Why AI in biology: from discovery to engineering | medium | framing thesis underpins all 16 | bio6-q-ai-in-biology-framing-1..4 | genome-information-calculator |
| 2 | `omics-and-big-data` | Omics, multiomics and why biology is big data | high | E2, E4 (+ polls P03, P04) | bio6-q-omics-and-big-data-1..4 | genome-information-calculator, standard-error-scaling-calculator |
| 3 | `ml-foundations-and-methods` | AI, ML and DL: taxonomy and classical methods | high | E8, E9, E11, E12 (+ poll P08) | bio6-q-ml-foundations-and-methods-1..4 | least-squares-fit-calculator, soft-margin-svm-calculator |
| 4 | `model-training-and-validation` | Training, validation and why biology is hard for AI | high | E13, E14 (+ polls P05, P06, P09) | bio6-q-model-training-and-validation-1..4 | least-squares-fit-calculator, training-loss-calculator, early-stopping-gap-calculator |
| 5 | `neural-networks-for-biology` | Neural network architectures for biological data | high | E3, E7, E12 (+ poll P07) | bio6-q-neural-networks-for-biology-1..4 | attention-calculator, mlp-forward-pass-calculator, cnn-convolution-calculator |
| 6 | `protein-structure-prediction` | From sequence to structure: AlphaFold and CASP | high | E1, E3, E5, E6 (+ polls P10–P12) | bio6-q-protein-structure-prediction-1..4 | structure-score-calculator |
| 7 | `transformers-and-attention` | Transformers and the role of attention | medium | E15 (+ poll P13) | bio6-q-transformers-and-attention-1..4 | attention-calculator, multi-head-attention-calculator |
| 8 | `diffusion-and-generative-models` | Denoising diffusion and generative design | medium | E16 | bio6-q-diffusion-and-generative-models-1..4 | forward-diffusion-calculator, reverse-diffusion-step-calculator |
| 9 | `de-novo-design-and-therapeutics` | De novo protein design and its translation to therapeutics | low | none (zero exam-list coverage) | bio6-q-de-novo-design-and-therapeutics-1..4 | *(none)* |
| 10 | `quantum-computing-ethics-and-outlook` | Quantum computing, ethics and the future of bioengineering | medium | E10 (+ poll P14) | bio6-q-quantum-computing-ethics-and-outlook-1..4 | circuit-success-probability-calculator |

### Top priorities (where marks concentrate)

1. **Protein structure prediction** — 7 items (E1, E3, E5, E6, P10–P12), the largest cluster: why folding was hard, CASP/GDT, AlphaFold step changes, PDB / AlphaFold DB.
2. **Model training and validation** — 5 items (E13, E14, P05, P06, P09): overfitting, train/validation/test, k-fold cross-validation, why biology is hard for AI.
3. **ML foundations and methods** — 5 items (E8, E9, E11, E12, P08): AI ⊃ ML ⊃ DL taxonomy, transfer learning, learning paradigms.
4. **Omics and big data** — 4 items (E2, E4, P03, P04): heterogeneity, multimodality, integration.
5. **Neural networks for biology** — 4 items (E3, E7, E12, P07): MLP, CNN, RNN, graph convolution, autoencoder.

The remaining five topics are medium or low and together carry fewer marks; master the mechanism rather than the diagram.

---

## 2. Per-topic sections

Each topic section follows the same order:

1. **Theory formulas** — the named formulas with LaTeX and what each variable means.
2. **Calculators** — which calculators apply, what variables they solve and what formulas they implement.
3. **Practice questions** — the four `bio6-q-{topic}-{N}` items with id, type, difficulty and the formula(s) each needs.
4. **General procedure** — the repeatable steps for any question on this topic.
5. **Worked-example walkthrough** — how the three worked examples map onto the procedure.

### 2.1. Topic 1 — ai-in-biology-framing

**Why AI in biology: from discovery to engineering** (medium). Biology as an extreme-scale information problem: DNA as a 3-billion-character codebase; the thesis that AI turns biology into an engineering discipline; the AI-in-Biosciences map of 3 capabilities, 4 application domains and 7 PROTEIN embedding tasks.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-ai-in-biology-framing-genome-information` | Genome information and storage | $H = -\sum_{i\in\{A,C,G,T\}} p_i \log_2 p_i$, $I = NH$, $S = I/8$ | Bits per base (max 2 bits/base for uniform), total information bits, storage bytes |
| `bio6-f-ai-in-biology-framing-sequence-space` | Sequence space (Levinthal) | $N_{\mathrm{seq}}(n) = 20^n$ | Distinct proteins an $n$-residue chain can spell |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `genome-information-calculator` | $H, N, I, S$ and any $p_i$ | $H = -\sum p_i \log_2 p_i$; $I = NH$; $S = I/8$; base frequencies sum to 1; $N = I/H$ backwards |

Also relevant to omics-and-big-data (shared calculator).

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-ai-in-biology-framing-1` | Calculation | easy | genome-information | genome-information-calculator |
| `bio6-q-ai-in-biology-framing-2` | Interpretation | medium | genome-information | genome-information-calculator |
| `bio6-q-ai-in-biology-framing-3` | Explanation | medium | genome-information | genome-information-calculator (context) |
| `bio6-q-ai-in-biology-framing-4` | Estimation | hard | sequence-space | *(no dedicated calculator; hand calculation)* |

#### General procedure

1. Identify whether the question is about information per base (entropy), total information (length × entropy), storage (÷ 8), or sequence-space size ($20^n$).
2. For entropy: confirm the four frequencies sum to 1, use log base 2 (bits), and apply the minus sign. Uniform composition gives the ceiling $H = \log_2 4 = 2$ bits/base; any skew lowers $H$.
3. Convert bits to bytes by dividing by 8; scale by genome length or number of genomes as needed.
4. For sequence space: count residues ($n = (L - 3)/3$ with one stop codon), then $\log_{10} N = n \log_{10} 20 \approx 1.301 n$.
5. For explanation questions, name the mechanism: objective before experiment defines engineering mode; AI proposes candidates, the wet lab decides.

#### Worked-example walkthrough

- `bio6-e-ai-in-biology-framing-1`: uniform genome entropy → 2 bits/base → storage. Maps to q-1 and q-2.
- `bio6-e-ai-in-biology-framing-2`: biased composition entropy vs fixed 2-bit code; entropy is symmetric in base labels (the "GC-rich is more complex" error is false). Maps to q-2.
- `bio6-e-ai-in-biology-framing-3`: discovery vs engineering mode, the three capabilities / four domains / seven PROTEIN tasks, why the wet lab stays in the loop, and why "compile the genome" is wrong (~2 % coding in humans). Maps to q-3.
- Sequence-space example (in q-4's steps): $20^{140} \approx 1.39 \times 10^{182}$, versus $10^{80}$ atoms; one day's $2\times10^5$ assays cover $\approx 1.4\times10^{-177}$ of the space → AI must compress and steer, not enumerate.

---

### 2.2. Topic 2 — omics-and-big-data

**Omics, multiomics and why biology is big data** (high). The omics families; heterogeneity and multimodality matter more than dataset size; integration of compound–gene–function–cell–disease data into predictive biology.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-omics-and-big-data-shannon-entropy` | Shannon entropy per base and genome information | $H = -\sum_i p_i \log_b p_i$, $I = NH$ | Entropy per base and total genome information |
| `bio6-f-omics-and-big-data-standard-error-scaling` | Standard error of the mean | $\mathrm{SE}(\bar{x}) = \sigma/\sqrt{n}$ | Uncertainty of a mean; falls as $1/\sqrt{n}$, linear in $\sigma$ |
| `bio6-f-omics-and-big-data-multiomics-factorisation` | Chain-rule factorisation | $p(V,P,M) = p(V)\,p(P\mid V)\,p(M\mid P)$ | Joint omics distribution as marginal × conditionals; conditional independence $p(C\mid A,B)=p(C\mid B)$ |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `genome-information-calculator` | $H, N, I, S$ | Shannon entropy $H$, information $I=NH$, storage $S=I/8$ |
| `standard-error-scaling-calculator` | SE, $\sigma$, $n$ | $\mathrm{SE} = \sigma/\sqrt{n}$; $n = (\sigma/\mathrm{SE})^2$ |

Also relevant to ai-in-biology-framing (genome-information shared).

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-omics-and-big-data-1` | Calculation | medium | Shannon-entropy | genome-information-calculator |
| `bio6-q-omics-and-big-data-2` | Calculation | easy | standard-error-scaling | standard-error-scaling-calculator |
| `bio6-q-omics-and-big-data-3` | Interpretation | hard | multiomics-factorisation | *(none — hand chain rule)* |
| `bio6-q-omics-and-big-data-4` | Explanation | medium | multiomics-factorisation + Shannon-entropy | *(conceptual; entropy context)* |

#### General procedure

1. **Entropy question:** sum $-p_i \log_2 p_i$ over the four bases; pair equal frequencies to reduce arithmetic; never use log10; never drop the minus sign. Max is 2 bits/base.
2. **Information/storage:** $I = NH$ bits, $S = I/8$ bytes. Compare against a fixed 2-bit code ($2N$ bits); the gap is redundancy, not lost information.
3. **Standard error:** $\mathrm{SE} = \sigma/\sqrt{n}$. To halve SE, quadruple $n$ ($4\times$ cost for $2\times$ precision). Reducing noise is linear ($8\times$ quieter → $8\times$ smaller SE), so it beats buying replicates.
4. **Multiomics chain rule:** factorise along the causal cascade $p(V)P(M\mid P)$. To compute a marginal, sum out hidden layers: $p(M\mid V) = \sum_P p(P\mid V)p(M\mid P)$. The product of marginals assumes independence — that is the error to catch.
5. **Explanation answers:** biology is big data because of heterogeneity/multimodality across coupled scales, not volume. Combining layers helps via complementary evidence (likelihood ratios multiply), not noise cancellation.

#### Worked-example walkthrough

- `bio6-e-omics-and-big-data-1`: uniform vs biased genome entropy and storage (750 MB vs 739 MB). Maps to q-1.
- `bio6-e-omics-and-big-data-2`: standard error scalings; 16× more replicates → 4× better error, 8× less noise → 8× better error. Maps to q-2.
- `bio6-e-omics-and-big-data-3`: cohort chain rule, triple-positive count, marginalising the hidden protein layer, Bayes inversion, product-of-marginals error (0.132 vs 0.186). Maps to q-3.
- Explanation example (q-4): why big data means heterogeneity not volume; 2 % coding = $6\times10^7$ letters; ancestry estimates depend on the reference set; complementary not cancelling.

---

### 2.3. Topic 3 — ml-foundations-and-methods

**AI, ML and DL: taxonomy and classical methods** (high). AI ⊃ ML ⊃ DL as nested sets; supervised / unsupervised / reinforcement learning; a method-selection flowchart; classical methods (regression, SVM, gradient boosting, PCA, clustering); transfer learning.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-ml-foundations-and-methods-ols-least-squares` | OLS least squares | $\beta_1 = S_{xy}/S_{xx}$, $\beta_0 = \bar{y} - \beta_1\bar{x}$, $\mathrm{SSE} = S_{yy} - \beta_1^2 S_{xx}$, $\mathrm{RMSE} = \sqrt{\mathrm{SSE}/n}$ | Fit line, prediction, fit error |
| `bio6-f-ml-foundations-and-methods-soft-margin-svm` | Soft-margin SVM | $L = \max(0, 1 - y f)$, margin $M = 2/\|\mathbf w\|$, objective $\tfrac12\|\mathbf w\|^2 + C\sum_i \xi_i$ | Hinge loss per sample, margin width, total objective |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `least-squares-fit-calculator` | $\beta_1, \beta_0, \hat y, \mathrm{SSE}, \mathrm{RMSE}$ | $\beta_1 = S_{xy}/S_{xx}$; $\beta_0 = \bar y - \beta_1\bar x$; $\hat y = \beta_0 + \beta_1 x_q$; $\mathrm{SSE} = S_{yy} - \beta_1^2 S_{xx}$; $\mathrm{RMSE} = \sqrt{\mathrm{SSE}/n}$ |
| `soft-margin-svm-calculator` | $L, f, M, \|\mathbf w\|$ | $L = \max(0, 1-yf)$; $M = 2/\|\mathbf w\|$ |

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-ml-foundations-and-methods-1` | Explanation | easy | *(taxonomy; no formula)* | *(none)* |
| `bio6-q-ml-foundations-and-methods-2` | Calculation | medium | OLS-least-squares | least-squares-fit-calculator |
| `bio6-q-ml-foundations-and-methods-3` | Calculation | hard | soft-margin-SVM | soft-margin-svm-calculator |
| `bio6-q-ml-foundations-and-methods-4` | Interpretation | medium | early-stopping-gap (training/validation) | *(none — interpretation)* |

#### General procedure

1. **Taxonomy / flowchart:** AI includes every programmed machine; ML additionally fits parameters to data; DL additionally learns the feature representation. Labels → supervised; no labels → unsupervised (clustering); reward after action → reinforcement learning. Raw images → CNN branch; hand-made features → classical (SVM/random forest/gradient boosting).
2. **OLS fit:** compute means, $S_{xx} = \sum(x_i-\bar x)^2$, $S_{xy} = \sum(x_i-\bar x)(y_i-\bar y)$; $\beta_1 = S_{xy}/S_{xx}$, $\beta_0 = \bar y - \beta_1\bar x$. The line passes through $(\bar x, \bar y)$, not through the first point. $\mathrm{RMSE} = \sqrt{\mathrm{SSE}/n}$; $R^2 = 1 - \mathrm{SSE}/\mathrm{SST}$.
3. **SVM:** functional margin $f = y(\mathbf w^\top \mathbf x + b)$; hinge $L = \max(0, 1-yf)$ (zero outside the band); margin lines $3x_1-2x_2=\pm1$; width $M = 2/\|\mathbf w\|$ (full width), half-margin $1/\|\mathbf w\|$. Support vectors have $y_i f_i \le 1$; misclassified have $y_i f_i < 0$. Raising $C$ penalises violations more, narrows the margin.
4. **Interpretation:** high training score + low new-data score = overfitting (dataset-specific noise), not optimiser failure, not too much data, not too few parameters.

#### Worked-example walkthrough

- `bio6-e-ml-foundations-and-methods-1`: four-point screen fit; slope 1.05, intercept 0.11, RMSE 0.042. Maps to q-2.
- `bio6-e-ml-foundations-and-methods-2`: hinge loss and margin width worked numbers ($L=0.5$ at $f=0.5$; $M = 2/1.414 \approx 1.414$). Maps to q-3.
- `bio6-e-ml-foundations-and-methods-3`: taxonomy nesting and flowchart branch choices (SVM/random forest/gradient boosting for 9 hand-made features; 2D CNN for raw images). Maps to q-1 and q-4.

---

### 2.4. Topic 4 — model-training-and-validation

**Training, validation and why biology is hard for AI** (high). Train/validation/test split; k-fold cross-validation (5 folds + 1 held-out test block); underfit / good-fit / overfit; learning rate; early stopping; five reasons biology is hard for AI; ten deep-learning rules.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-model-training-and-validation-training-loss` | Training loss | $\mathcal L(\theta) = \frac1N \sum_i (y_i - f_\theta(x_i))^2 = \mathrm{SSE}/N$ | Mean-squared training loss |
| `bio6-f-model-training-and-validation-cross-validation-error` | Cross-validation error | $\bar E = \frac1K \sum_k E_k$ ($K=5$) | Mean fold validation error |
| `bio6-f-model-training-and-validation-early-stopping-gap` | Early stopping / gap | $t^* = \arg\min_t \mathcal L_{\mathrm{val}}(t)$; $\mathrm{Gap} = \mathcal L_{\mathrm{val}} - \mathcal L_{\mathrm{train}}$ | Stopping epoch; generalisation gap |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `least-squares-fit-calculator` | $\mathrm{SSE}, \mathrm{RMSE}$ | $\mathrm{SSE} = S_{yy} - \beta_1^2 S_{xx}$; $\mathrm{RMSE} = \sqrt{\mathrm{SSE}/n}$ |
| `training-loss-calculator` | $L, \mathrm{SSE}, N, \theta_{\mathrm{new}}$ | $L = \mathrm{SSE}/N$; $\theta_{t+1} = \theta_t - \eta \nabla L$ |
| `early-stopping-gap-calculator` | gap, early-stopping epoch | $\mathrm{Gap} = \mathcal L_{\mathrm{val}} - \mathcal L_{\mathrm{train}}$ |

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-model-training-and-validation-1` | Calculation | easy | training-loss | training-loss-calculator |
| `bio6-q-model-training-and-validation-2` | Calculation | medium | cross-validation-error | *(hand average over 5 folds)* |
| `bio6-q-model-training-and-validation-3` | Interpretation | medium | early-stopping-gap | early-stopping-gap-calculator |
| `bio6-q-model-training-and-validation-4` | Derivation | hard | training-loss | training-loss-calculator |

#### General procedure

1. **Training loss:** residuals $r_i = y_i - \hat y_i$; $\mathrm{SSE} = \sum r_i^2$; $L = \mathrm{SSE}/N$; $\mathrm{RMSE} = \sqrt{L}$. Training loss only proves the optimiser ran — it is not performance.
2. **Cross-validation:** split $N$ training samples into $K=5$ folds (here 300 → 60 per fold, 240 train per fold); $\bar E = \frac15\sum E_k$; fold standard deviation uses $K-1=4$. Lower mean CV error wins if the gap exceeds the fold spread.
3. **Early stopping:** stop at $\min_t \mathcal L_{\mathrm{val}}(t)$. After that point, training loss keeps falling while validation loss rises — the gap $\mathcal L_{\mathrm{val}} - \mathcal L_{\mathrm{train}}$ is the overfitting signal. Never train until training loss stops improving.
4. **Why biology is hard:** noisy data, few labels, expensive experiments, high dimensionality, physics constraints. A held-out test set from the same campaign cannot reveal cross-lab / distribution shift; that needs deployment-setting test data.

#### Worked-example walkthrough

- `bio6-e-model-training-and-validation-1`: training loss $L = 1.22/3 \approx 0.407$; gradient step $\theta_{\mathrm{new}} = 0.5 - 0.1(2) = 0.3$. Maps to q-1 and q-4.
- `bio6-e-model-training-and-validation-2`: five-fold CV means (6.59 vs 7.37), fold spread 0.37, RMSE $\sqrt{6.59} = 2.57$ °C vs assay ±0.5 °C → model limits accuracy. Maps to q-2.
- `bio6-e-model-training-and-validation-3`: validation minimum at epoch 24; gap 6.5 growing to 18.8; RMS 3.95 vs 4.68 g/L; training loss falling while validation rises refutes "lower training loss = better". Maps to q-3.
- Gradient derivation example (q-4): $\theta^* = \frac{x_1 y_1 + x_2 y_2}{x_1^2 + x_2^2} = 4.44$; learning rate too small → slow, too large → overshoot to 4.55 with loss 0.0083 vs minimum 0.0045.

---

### 2.5. Topic 5 — neural-networks-for-biology

**Neural network architectures for biological data** (high). MLP, CNN, RNN, graph convolutional network, autoencoder; each with input/hidden/output layers and a biological task (toxicity, microscopy, DNA binding, PPI graphs, sequence compression).

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax` | MLP forward pass + softmax | $\mathbf h^{(l)} = \sigma(\mathbf W^{(l)}\mathbf h^{(l-1)} + \mathbf b^{(l)})$, $\hat{\mathbf y} = \mathrm{softmax}(\mathbf W^{(L)}\mathbf h^{(L-1)} + \mathbf b^{(L)})$ | Activations and class probabilities |
| `bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing` | 2-D convolution + weight sharing | $y_{i,j} = b + \sum_{k,l} w_{k,l} x_{i+k,j+l}$; $N = K^2 + 1$ | Filter response; parameter count independent of image size |
| `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error` | Autoencoder reconstruction + compression | $\mathcal L(\theta) = \frac1N \sum_i \|\mathbf x_i - \mathrm{Decoder}(\mathrm{Encoder}(\mathbf x_i))\|_2^2$; $\rho = n_{\mathrm{latent}}/n_{\mathrm{input}}$ | Reconstruction MSE; compression ratio |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `attention-calculator` | attention weights, head output | scaled dot-product; $d_k = d_{\mathrm{model}}/h$; softmax over keys |
| `mlp-forward-pass-calculator` | hidden activations, output scores, probabilities, parameter count | $z = \mathbf W h + \mathbf b$; ReLU; softmax; $N_l = n_{l-1}n_l + n_l$ |
| `cnn-convolution-calculator` | filter response, parameter count, valid-output size | $y_{i,j} = b + \sum w x$; $N = K^2 + 1$; $H_{\mathrm{out}} = H - K + 1$ |

Also relevant to transformers-and-attention (attention shared).

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-neural-networks-for-biology-1` | Calculation | easy | autoencoder-reconstruction-error | *(hand; 1-hot substitution cost 2)* |
| `bio6-q-neural-networks-for-biology-2` | Calculation | medium | MLP-forward-pass-softmax | mlp-forward-pass-calculator |
| `bio6-q-neural-networks-for-biology-3` | Interpretation | hard | CNN-convolution-weight-sharing | cnn-convolution-calculator |
| `bio6-q-neural-networks-for-biology-4` | *(concept)* | *(medium)* | *(architecture selection)* | *(none)* |

*(Note: topic lists three practice questions explicitly with ids 1–3; the fourth is implied by the topic's four-question pattern. The three above carry formula ids; q-4 is an explanation of architecture choice.)*

#### General procedure

1. **MLP forward pass:** layer by layer, $z = \mathbf W h + \mathbf b$ then activation (ReLU clips negatives to 0); final layer softmax $\hat y_k = e^{z_k}/\sum_j e^{z_j}$ (probabilities sum to 1). Parameter count per layer $N_l = n_{l-1} n_l + n_l$ (weights + biases).
2. **CNN:** one filter response $y_{i,j} = b + \sum_{k,l} w_{k,l} x_{i+k,j+l}$; the same $K^2$ weights plus one bias are reused at every position, so $N = K^2 + 1$ regardless of image size. Valid output $H_{\mathrm{out}} = H - K + 1$. The CNN gives up position-specific information.
3. **Autoencoder:** reconstruction error $\|\mathbf x - \hat{\mathbf x}\|_2^2$; a substituted one-hot base costs 2 (two entries flip). Compression ratio $\rho = n_{\mathrm{latent}}/n_{\mathrm{input}}$; compression factor $c = 1/\rho$. Lossy: discarded entries cannot be recovered.
4. **Architecture choice:** MLP for tabular descriptors; CNN for images/microscopy; RNN for sequences; graph convolution for PPI; autoencoder for compression without labels.

#### Worked-example walkthrough

- `bio6-e-neural-networks-for-biology-1`: MLP forward pass; hidden $(0, 3.5)$, scores $(2.0, 3.5)$, probabilities $(0.182, 0.818)$; 12 parameters. Maps to q-2.
- `bio6-e-neural-networks-for-biology-2`: CNN 3×3 vertical-edge filter on a 4×4 image; $y_{1,1} = -5.5$; 10 vs 26 parameters (2.6× fewer). Maps to q-3.
- `bio6-e-neural-networks-for-biology-3`: autoencoder one-hot D→E substitution costs 2; $\rho = 3/30 = 0.1$, factor 10; MSE per entry $2/30 = 0.067$. Maps to q-1.

---

### 2.6. Topic 6 — protein-structure-prediction

**From sequence to structure: AlphaFold and the CASP benchmark** (high). Protein primer; codon table (64 codons, 3 STOP); CASP7–CASP14 median free-modelling accuracy on the GDT 0–100 scale; AlphaFold and AlphaFold2 step changes; PDB / AlphaFold DB; pLDDT and PAE.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-protein-structure-prediction-gdt-score` | GDT (Global Distance Test) | $\mathrm{GDT} = \frac14 \sum_{d\in\{1,2,4,8\}} \big[\frac1N \sum_i \mathbb 1(\|\mathbf x^{\mathrm{model}}_i - \mathbf x^{\mathrm{exp}}_i\| \le d)\big] \times 100$ | Mean of $P_1, P_2, P_4, P_8$ percentages; CASP accuracy 0–100 |
| `bio6-f-protein-structure-prediction-sequence-and-conformation-space` | Sequence vs conformation space (Levinthal) | $N_{\mathrm{seq}}(n) = 20^n$, $N_{\mathrm{conf}}(n) \approx 3^n$, $t_{\mathrm{search}} = 3^n t_{\mathrm{step}}$ | Distinct proteins; conformations per protein; brute-force time |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `structure-score-calculator` | GDT, $P_d$, $n$, $N_{\mathrm{seq}}$, $N_{\mathrm{conf}}$, $t_{\mathrm{search}}$ | $P_d = n_d/N \times 100$; $\mathrm{GDT} = (P_1+P_2+P_4+P_8)/4$; $n = (L-3)/3$; $N_{\mathrm{seq}} = 20^n$; $N_{\mathrm{conf}} = 3^n$; $t_{\mathrm{search}} = N_{\mathrm{conf}} t_{\mathrm{step}}$ |

Also relevant to ai-in-biology-framing (sequence-space shared).

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-protein-structure-prediction-1` | Calculation | easy | GDT-score | structure-score-calculator |
| `bio6-q-protein-structure-prediction-2` | Calculation | medium | sequence-and-conformation-space | structure-score-calculator |
| `bio6-q-protein-structure-prediction-3` | Explanation | medium | GDT + sequence-space | *(conceptual; calculator context)* |
| `bio6-q-protein-structure-prediction-4` | Interpretation | hard | GDT-score + pLDDT/PAE | structure-score-calculator (GDT part) |

#### General procedure

1. **GDT:** superpose model on experiment; for each residue compute distance to its true position; tally into shells $d \in \{1,2,4,8\}$ Å with $n_1 \le n_2 \le n_4 \le n_8 \le N$; $P_d = n_d/N \times 100$; $\mathrm{GDT} = (P_1+P_2+P_4+P_8)/4 = (n_1+n_2+n_4+n_8)/(4N)\times100$. Never add the four percentages (that gives an impossible >100 score). GDT is not RMSD.
2. **Benchmark placement:** CASP7–CASP12 flat band ≈ 30–41 GDT; AlphaFold ≈ 57 (CASP13); AlphaFold2 ≈ 87 (CASP14). Values are gridline reads, approximate.
3. **Sequence/conformation space:** $n = (L-3)/3$ residues (one stop codon); $N_{\mathrm{seq}} = 20^n$ distinct proteins, $N_{\mathrm{conf}} = 3^n$ conformations of one protein; $t_{\mathrm{search}} = 3^n t_{\mathrm{step}}$. Levinthal: brute force outlasts the universe, so folding algorithms replaced enumeration.
4. **pLDDT vs PAE:** pLDDT is per-residue local confidence (>90, 70–90, 50–70, <50); PAE is a pairwise residue matrix (relative placement). A model can be locally confident and globally wrong in domain orientation (pale off-diagonal PAE → low GDT despite high pLDDT).
5. **What 87 GDT does not imply:** folding is not simple (space unchanged, only enumeration replaced by a learned map); physics is not obsolete (learned implicitly from data).

#### Worked-example walkthrough

- `bio6-e-protein-structure-prediction-1`: ten residues, deviations 0.5–9.0 Å; $n_1=2, n_2=4, n_4=6, n_8=9$; $P = 20/40/60/90\%$; GDT = 52.5. Maps to q-1.
- `bio6-e-protein-structure-prediction-2`: benchmark band 34/41/34/30/30/41 → step to 57 → 87; ~13 points left to the 100 ceiling. Maps to q-3.
- `bio6-e-protein-structure-prediction-3`: Levinthal for a 303 nt chain → $n=100$, $3^{100} \approx 5.15\times10^{47}$ conformations, $1.6\times10^{31}$ years at 1 ns, $\approx 10^{21}$ times the age of the universe. Maps to q-2.
- pLDDT/PAE example (q-4): 190/240 residues above pLDDT 70 (79.2 %), 20 below 50 (8.3 %); pale off-diagonal PAE → relative domain orientation uncertain; GDT capped at 50 if one 120-residue domain is misplaced; no cross-domain binder from this model.

---

### 2.7. Topic 7 — transformers-and-attention

**Transformers and the role of attention** (medium). Encoder–decoder stack; embedding plus positional encoding; multi-head attention / Add & Norm / feed-forward blocks; decoder cross-attention; why self-attention suits protein sequences.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-transformers-and-attention-scaled-dot-product` | Scaled dot-product attention | $\mathrm{Attention}(Q,K,V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$ | Attention weights and head output |
| `bio6-f-transformers-and-attention-multi-head` | Multi-head attention | $\mathrm{MultiHead} = \mathrm{Concat}(\mathrm{head}_1,\dots,\mathrm{head}_h)W^O$ | $d_k = d_{\mathrm{model}}/h$; concatenation then $W^O$ |
| `bio6-f-transformers-and-attention-positional-encoding` | Sinusoidal positional encoding | $\mathrm{PE}(pos,2i) = \sin(pos/10000^{2i/d_{\mathrm{model}}})$, $\mathrm{PE}(pos,2i+1) = \cos(\dots)$ | Position vector added to embedding |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `attention-calculator` | scaled logits, attention weights, head output, head width | $d_k = d_{\mathrm{model}}/h$; $s = q^\top k$; $z = s/\sqrt{d_k}$; $\alpha_j = e^{z_j}/\sum_l e^{z_l}$; output $= \sum_j \alpha_j v_j$ |
| `multi-head-attention-calculator` | $d_k, d_{\mathrm{model}}, h$ | $d_k = d_{\mathrm{model}}/h$; $h \times d_k = d_{\mathrm{model}}$ |

Also relevant to neural-networks-for-biology (attention shared).

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-transformers-and-attention-1` | Calculation | easy | scaled-dot-product | attention-calculator |
| `bio6-q-transformers-and-attention-2` | Interpretation | medium | scaled-dot-product (causal mask) | attention-calculator (context) |
| `bio6-q-transformers-and-attention-3` | Explanation | medium | multi-head + positional-encoding | multi-head-attention-calculator (context) |
| `bio6-q-transformers-and-attention-4` | Derivation | hard | scaled-dot-product + multi-head | attention-calculator (context) |

#### General procedure

1. **Scaled dot-product:** scores $s_{ij} = q_i^\top k_j$; scale by $\sqrt{d_k}$ so logits stay unit-scale (otherwise softmax saturates); softmax over the key axis so weights sum to 1 over keys for each query; output at position $i$ is $\sum_j \alpha_{ij} v_j$, a convex combination of values.
2. **Why $\sqrt{d_k}$:** with unit-variance entries, $\operatorname{Var}(q^\top k) = d_k$, so $\operatorname{Std} = \sqrt{d_k}$; dividing restores unit variance. Without it, one key takes essentially all mass, the output collapses to one value, and $\partial\alpha_i/\partial\ell_j = \alpha_i(\delta_{ij}-\alpha_j) \to 0$ so gradients die.
3. **Multi-head:** $d_k = d_{\mathrm{model}}/h$; $h$ heads of $d_k$ concatenate to $d_{\mathrm{model}}$; every head shares the same $\sqrt{d_k}$; heads are concatenated (not summed) then mixed by $W^O$. All heads see the same sequence; only projections differ.
4. **Causal vs encoder:** decoder sets future logits to $-\infty$ before softmax (weight exactly 0, looks only backward); encoder is unmasked (looks both ways). Encoder map → residue-residue contact map; decoder map → next-residue prediction.
5. **Positional encoding:** attention alone is permutation-equivariant, so a fixed sinusoidal vector is added element-wise to the embedding to restore order; even dims sine, odd dims cosine; not learned in the original paper.

#### Worked-example walkthrough

- `bio6-e-transformers-and-attention-1`: $q=(1,1)$, $k_1=(2,0)$, $k_2=(0,1)$, values $(2,0),(0,4)$, $d_k=2$; scaled logits 1.414/0.707; weights $(0.670, 0.330)$; output $(1.34, 1.32)$. Without scaling: $(0.731, 0.269)$, output $(1.462, 1.076)$ — more peaked, exactly what scaling prevents. Maps to q-1 and q-4.
- `bio6-e-transformers-and-attention-2`: $d_{\mathrm{model}}=512$, $h=8$ → $d_k=64$, divisor $\sqrt{64}=8$; toy head $q\cdot k = 3$ → scaled logit $3/\sqrt2 = 2.121$. Maps to q-4.
- `bio6-e-transformers-and-attention-3`: $d_{\mathrm{model}}=4$, $pos=1$ → PE = $(0.8415, 0.5403, 0.0100, 0.99995)$; low-index pairs move quickly, high-index barely move. Maps to q-3.
- Causal example (q-2): $n=250$, position 150; decoder weight on position 151 is exactly 0 (masked), encoder 0.06; decoder uses 151/250 = 0.604 of positions, encoder all 250.

---

### 2.8. Topic 8 — diffusion-and-generative-models

**Denoising diffusion and generative design** (medium). Forward noising from $\mathcal N(0,1)$ through $X_1 \to \cdots \to X_5$; reverse generative step $X_T \to \cdots \to X_0$ that estimates and subtracts noise; RoseTTAFold self-conditioning; four conditioning regimes.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-diffusion-and-generative-models-forward-diffusion` | Forward diffusion | $x_t = \sqrt{\bar\alpha_t}\,x_0 + \sqrt{1-\bar\alpha_t}\,\epsilon$ | Corrupted sample at noise level $t$ |
| `bio6-f-diffusion-and-generative-models-reverse-step` | Reverse (denoising) step | $x_{t-1} = \frac{1}{\sqrt{\alpha_t}}\left(x_t - \frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\epsilon_\theta\right) + \sigma_t z$ | One denoising step; $\sigma_t z$ is the fresh randomness |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `forward-diffusion-calculator` | $\bar\alpha_t, x_t, \hat x_0$ | $x_t = \sqrt{\bar\alpha_t}x_0 + \sqrt{1-\bar\alpha_t}\epsilon$; $\hat x_0 = (x_t - \sqrt{1-\bar\alpha_t}\epsilon_\theta)/\sqrt{\bar\alpha_t}$ |
| `reverse-diffusion-step-calculator` | $x_{t-1}$ | $x_{t-1} = \frac{1}{\sqrt{\alpha_t}}(x_t - \frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta) + \sigma_t z$ |

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-diffusion-and-generative-models-1` | Calculation | easy | forward-diffusion | forward-diffusion-calculator |
| `bio6-q-diffusion-and-generative-models-2` | Interpretation | medium | forward + reverse-step | forward + reverse calculator |
| `bio6-q-diffusion-and-generative-models-3` | Explanation | medium | forward + reverse-step | *(conceptual)* |
| `bio6-q-diffusion-and-generative-models-4` | Calculation | hard | forward + reverse-step | forward + reverse calculator |

#### General procedure

1. **Forward (noising):** fixed, untrained Gaussian schedule; $x_t = \sqrt{\bar\alpha_t}x_0 + \sqrt{1-\bar\alpha_t}\epsilon$ composes in one shot (all steps Gaussian). $\bar\alpha_t$ is a product over $t$ steps — exponentiate, don't add betas linearly.
2. **Crossover to noise-dominated:** $1-\bar\alpha_t > \bar\alpha_t$ iff $\bar\alpha_t < 0.5$; solve $t > \ln(0.5)/\ln(1-\beta)$.
3. **Reverse (denoising):** start from $X_T \sim \mathcal N(0,1)$; each step subtracts predicted noise weighted by $\beta_t/\sqrt{1-\bar\alpha_t}$, rescales by $1/\sqrt{\alpha_t}$, then adds fresh draw $\sigma_t z$. The direction is $X_T \to X_0$, never the reverse.
4. **Why predict noise, not $x_0$:** given $x_t$, $\operatorname{Var}(x_0\mid x_t) = (1-\bar\alpha_t)/\bar\alpha_t$ blows up as $\bar\alpha_t \to 0$; the noise target $\epsilon$ has unit variance at every level. Error enters reconstruction as $\sqrt{(1-\bar\alpha_t)/\bar\alpha_t}\,(\epsilon - \epsilon_\theta)$.
5. **Stochastic vs deterministic:** the fresh $\sigma_t z$ term makes two runs from the same start differ; DDIM sets $z=0$ and re-uses the model on a sub-sequence, reproducible at the cost of diversity.
6. **RFdiffusion:** forward tier untrained; reverse tier guided by RoseTTAFold at every step (not just a final filter); self-conditioning re-noises the $X_0$ prediction and feeds it back. Four regimes besides unconditional: Symmetric Noise → symmetric oligomers; Binding Target → binders; Functional Motif → motif scaffolding; Symmetric Motif → symmetric scaffolding.

#### Worked-example walkthrough

- `bio6-e-diffusion-and-generative-models-1`: $\beta=0.15$, $\bar\alpha_t = 0.85^t$; crossover at $t=5$ ($\bar\alpha_5 = 0.4437 < 0.5$); signal weight 0.6661, noise weight 0.7459; $x_5 = 0.4264$; clean estimate $0.8641$. Maps to q-1.
- `bio6-e-diffusion-and-generative-models-2`: conditional variance $(1-\bar\alpha_t)/\bar\alpha_t$ = 0.25 at $\bar\alpha=0.80$, 4.00 at $\bar\alpha=0.20$ (factor 16); noise target unit variance everywhere; error amplification $0.5\times$ vs $2.0\times$. Maps to q-2.
- `bio6-e-diffusion-and-generative-models-3`: RFdiffusion pipeline and conditioning regimes; guidance every step; cost $O(n^2 d_{\mathrm{model}})$. Maps to q-3.
- Multi-step example (q-4): betas 0.15/0.25/0.35; $x_3 = 0.9498$; clean estimate 1.1783 (error +0.1783); reverse steps $x_2 = 0.7997$, $x_1 = 1.0597$; deterministic ($z=0$) gives $x_2 = 1.0363$, $x_1 = 0.9329$, gap 0.1267 from propagated fresh randomness.

---

### 2.9. Topic 9 — de-novo-design-and-therapeutics

**De novo protein design and its translation to therapeutics** (low). 2024 Chemistry Nobel; RFdiffusion / ProteinMPNN / AlphaFold2 closed loop; hybridoma 6 months vs Mimibinder 1 month; snakebite burden; venom binders; pMHC design and CAR-T; DTU industry projects. Zero exam-list coverage — learn the headline constants only.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-de-novo-design-and-therapeutics-discovery-speedup` | Discovery speed-up | $S = t_{\mathrm{hybridoma}}/t_{\mathrm{mimibinder}}$ | Fold speed-up of in-silico vs wet-lab route |
| `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio` | Binder excess ratio | $R = n_{\mathrm{binder}}/n_{\mathrm{toxin}}$ | Binder:toxin ratio at assay |
| `bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth` | A375 confluence growth | $A(t) = A_0 e^{t/\tau}$; doubling time $\tau\ln 2$ | Normalised confluence over time |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| *(none)* | — | No calculator exists for this topic; all four formulas are hand-worked or memorised |

This is the only topic with **no calculator**. Its four practice questions are calculation/explanation but none maps to a tool.

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-de-novo-design-and-therapeutics-1` | Calculation | easy | discovery-speedup | *(none)* |
| `bio6-q-de-novo-design-and-therapeutics-2` | *(calculation)* | *(medium)* | binder-excess-ratio | *(none)* |
| `bio6-q-de-novo-design-and-therapeutics-3` | *(explanation)* | *(medium)* | a375-confluence-growth | *(none)* |
| `bio6-q-de-novo-design-and-therapeutics-4` | *(explanation)* | *(medium)* | pipeline + ethics | *(none)* |

*(Q-2/3/4 details: hybridoma 8 months vs mimibinder 12 days → 20-fold speed-up, 5472 h saved, 95 % timeline deleted, animal immunization and hybridoma fusion absent; binder excess ratio $1:10$ and $1:5$ with survival 100/100/60/80 %; A375 confluence ~375–420 % untreated vs ~55–65 % CAR-T treated at 1:1 and 0.5:1 effector:target; pipeline constants 106,970 ligands, 126 HLA class-I molecules, 9-mers one-hot 9×20=180 features, quantum interferometer vs Gaussian/Bernoulli baseline, TENT-VAE, 1,000 peptides → NetMHCpan 4.2 → top-20 to ELISA = 2 %.)*

#### General procedure

1. **Speed-up:** convert both durations to the same unit (months → days → hours); $S = t_{\mathrm{hybridoma}}/t_{\mathrm{mimibinder}}$. Hours saved $= t_{\mathrm{hybridoma}} - t_{\mathrm{mimibinder}}$; fraction deleted $= 1 - t_{\mathrm{mimibinder}}/t_{\mathrm{hybridoma}}$. The saving comes from deleting animal immunization and hybridoma fusion, not faster screening.
2. **Binder excess:** ratio $n_{\mathrm{binder}}:n_{\mathrm{toxin}}$ (1:10 and 1:5); survival percentages read at those ratios; the ratio is dimensionless.
3. **A375 growth:** normalised to 100 % at $t=0$; $A(t) = A_0 e^{t/\tau}$; doubling time $\tau\ln 2$. Untreated ~375–420 %, CAR-T treated ~55–65 % — growth from baseline, not a fraction of untreated.
4. **Pipeline constants:** memorise 106,970 ligands / 126 HLA-I / 9-mer one-hot 180 features / quantum interferometer ($\theta_1$–$\theta_4$, nodes O2–O4) vs classical Gaussian/Bernoulli / TENT-VAE generator+discriminator / 1,000 peptides / NetMHCpan 4.2 in silico / top-20 ELISA (2 %).
5. **Ethics:** four tiles (AI-designed pathogens, data privacy, bias in medical AI, accessibility); accessibility measure — open-source pipeline + public quantum cloud with tiered academic pricing so fixed cost is shared.

---

### 2.10. Topic 10 — quantum-computing-ethics-and-outlook

**Quantum computing, ethics and the future of bioengineering** (medium). Quantum platforms; hybrid quantum-classical TENT-VAE for MHC peptides; four ethical risks; dataset bias (E10); quantum half has zero exam-list coverage — ethics carries the marks.

#### Theory formulas

| Formula id | Name | LaTeX | What it gives |
|---|---|---|---|
| `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability` | Circuit success probability + coherence window | $\varepsilon = 1 - f_2$; $P_{\mathrm{circuit}} \approx (1-\varepsilon)^D \approx e^{-\varepsilon D}$; $N_{\mathrm{gates}} \approx T_{\mathrm{coherence}}/T_{\mathrm{gate}}$ | Error-free circuit probability; gates per coherence window |
| `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` | Qubit state, normalisation, measurement | $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$; $|\alpha|^2 + |\beta|^2 = 1$; $P(0) = |\alpha|^2$, $P(1) = |\beta|^2$ | Readout probabilities from amplitudes |

#### Calculators

| Calculator id | Solves for | Formulas implemented |
|---|---|---|
| `circuit-success-probability-calculator` | $\varepsilon, P_{\mathrm{circuit}}, D, f_2, T_{\mathrm{gate}}, N_{\mathrm{gates}}$ | $\varepsilon = 1-f_2$; $P \approx (1-\varepsilon)^D \approx e^{-\varepsilon D}$; $D = \ln(1/P)/\varepsilon$; $N_{\mathrm{gates}} = T_{\mathrm{coherence}}/T_{\mathrm{gate}}$ |

#### Practice questions

| Id | Type | Difficulty | Formula(s) needed | Calculator |
|----|------|------------|-------------------|------------|
| `bio6-q-quantum-computing-ethics-and-outlook-1` | Calculation | easy | qubit-state-and-measurement | *(hand; squaring amplitudes)* |
| `bio6-q-quantum-computing-ethics-and-outlook-2` | Calculation | medium | circuit-success-probability | circuit-success-probability-calculator |
| `bio6-q-quantum-computing-ethics-and-outlook-3` | Derivation | hard | circuit-success-probability | circuit-success-probability-calculator |
| `bio6-q-quantum-computing-ethics-and-outlook-4` | Explanation | medium | qubit-state-and-measurement + pipeline | *(conceptual)* |

#### General procedure

1. **Qubit measurement:** probabilities are squared magnitudes, never amplitudes; check $|\alpha|^2 + |\beta|^2 = 1$; expected counts $= N_{\text{shots}} \times P$; shots needed for $k$ zeros $= k/P(0)$. One shot collapses to one classical bit because amplitudes interfere only before readout.
2. **Circuit success:** $\varepsilon = 1 - f_2$ per two-qubit gate; independent gates → $P = (1-\varepsilon)^D = f_2^D \approx e^{-\varepsilon D}$ (valid for small $\varepsilon D$). Depth ceiling at success $P^*$: $D = \ln(1/P^*)/\varepsilon$.
3. **Coherence window:** convert both times to seconds before dividing; $N_{\mathrm{gates}} = T_{\mathrm{coherence}}/T_{\mathrm{gate}}$ using the slowest gate. Compare the window against the required depth; gate error usually binds before coherence does.
4. **Platform choice:** choose by $\varepsilon$ and the coherence window, not by qubit count (>1000 qubits ≠ usable depth). Only two-qubit errors enter the per-layer product; single-qubit fidelity is the wrong number.
5. **Ethics:** four risks (AI-designed pathogens, data privacy, bias in medical AI, accessibility). The quantum sampler shapes a probability distribution only — it measures no binding affinity; NetMHCpan 4.2 and ELISA are classical validation.

#### Worked-example walkthrough

- `bio6-e-quantum-computing-ethics-and-outlook-1$: $|\psi\rangle = (\sqrt3/2)|0\rangle + (1/2)|1\rangle$ → $P(0)=0.75$, $P(1)=0.25$; over 1000 shots ≈750 zeros, 250 ones. Maps to q-1.
- `bio6-e-quantum-computing-ethics-and-outlook-2$: $f_2 = 99.9\%$, $T_{\mathrm{coherence}}=500\,\mu$s, $T_{\mathrm{gate}}=10$ ns → $\varepsilon=10^{-3}$; $P_{10^4} \approx e^{-10} \approx 4.5\times10^{-5}$ (1 in 22,000); $N_{\mathrm{gates}} = 5.0\times10^4$ per window. Maps to q-2 and q-3.
- `bio6-e-quantum-computing-ethics-and-outlook-3$: ethics tiles and pipeline constants (106,970 ligands, 126 HLA-I, 180 features, 1,000 peptides → NetMHCpan → top-20 ELISA = 2 %); the sampler measures no affinity. Maps to q-4.

*(Note: worked-example numbering `bio6-e-quantum-computing-ethics-and-outlook-1..3` as listed in topics.json.)*

---

## 3. Calculator coverage matrix

| Calculator id | Topic(s) covered | Formulas implemented | Variables solved | Best for |
|---|---|---|---|---|
| `genome-information-calculator` | ai-in-biology-framing, omics-and-big-data | $H=-\sum p_i\log_2 p_i$; $I=NH$; $S=I/8$; $N=I/H$ | $p_A,p_C,p_G,p_T,H,N,I,S$ | Bits/base, genome information, storage bytes |
| `standard-error-scaling-calculator` | omics-and-big-data | $\mathrm{SE}=\sigma/\sqrt{n}$ | $\mathrm{SE},\sigma,n$ | Precision vs replicates vs noise |
| `least-squares-fit-calculator` | ml-foundations-and-methods, model-training-and-validation | $\beta_1=S_{xy}/S_{xx}$; $\beta_0=\bar y-\beta_1\bar x$; $\hat y$; $\mathrm{SSE}=S_{yy}-\beta_1^2S_{xx}$; $\mathrm{RMSE}=\sqrt{\mathrm{SSE}/n}$ | $\bar x,\bar y,x_q,S_{xx},S_{xy},S_{yy},n,\beta_1,\beta_0,\hat y,\mathrm{SSE},\mathrm{RMSE}$ | Fitting a screening line; prediction; fit error |
| `soft-margin-svm-calculator` | ml-foundations-and-methods | $L=\max(0,1-yf)$; $M=2/\|\mathbf w\|$ | $L,y,f,M,\|\mathbf w\|$ | Hinge loss; margin width |
| `training-loss-calculator` | model-training-and-validation | $L=\mathrm{SSE}/N$; $\theta_{t+1}=\theta_t-\eta\nabla L$ | $L,\mathrm{SSE},N,\theta_{\mathrm{new}},\theta_{\mathrm{old}},\eta,\nabla L$ | MSE; one gradient step |
| `early-stopping-gap-calculator` | model-training-and-validation | $\mathrm{Gap}=\mathcal L_{\mathrm{val}}-\mathcal L_{\mathrm{train}}$ | gap, stopping epoch | Overfitting signal; early stopping |
| `attention-calculator` | transformers-and-attention, neural-networks-for-biology | $d_k=d_{\mathrm{model}}/h$; $s=q^\top k$; $z=s/\sqrt{d_k}$; $\alpha_j=e^{z_j}/\sum_l e^{z_l}$; output $=\sum_j\alpha_jv_j$ | $q\cdot k_1,q\cdot k_2,s,z,\alpha,v,\text{out},d_k,d_{\mathrm{model}},h$ | Attention weights; head output; head width |
| `multi-head-attention-calculator` | transformers-and-attention | $d_k=d_{\mathrm{model}}/h$ | $d_k,d_{\mathrm{model}},h$ | Per-head dimension; concatenation spans $d_{\mathrm{model}}$ |
| `mlp-forward-pass-calculator` | neural-networks-for-biology | $z=\mathbf Wh+\mathbf b$; ReLU; softmax; $N_l=n_{l-1}n_l+n_l$ | activations, scores, probabilities, parameter count | MLP forward pass; parameter count |
| `cnn-convolution-calculator` | neural-networks-for-biology | $y_{i,j}=b+\sum w x$; $N=K^2+1$; $H_{\mathrm{out}}=H-K+1$ | filter response; parameter count; output size | CNN response; weight-sharing parameter count |
| `structure-score-calculator` | protein-structure-prediction, ai-in-biology-framing | $P_d=n_d/N\times100$; $\mathrm{GDT}=(P_1+P_2+P_4+P_8)/4$; $n=(L-3)/3$; $N_{\mathrm{seq}}=20^n$; $N_{\mathrm{conf}}=3^n$; $t_{\mathrm{search}}=N_{\mathrm{conf}}t_{\mathrm{step}}$ | $N,n_1,n_2,n_4,n_8,P_d,\mathrm{GDT},L,n,N_{\mathrm{seq}},N_{\mathrm{conf}},t_{\mathrm{step}},t_{\mathrm{search}}$ | GDT score; Levinthal search time |
| `forward-diffusion-calculator` | diffusion-and-generative-models | $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon$; $\hat x_0=(x_t-\sqrt{1-\bar\alpha_t}\epsilon_\theta)/\sqrt{\bar\alpha_t}$ | $\bar\alpha_t,x_t,\hat x_0,\epsilon$ | Corrupting a sample; clean estimate |
| `reverse-diffusion-step-calculator` | diffusion-and-generative-models | $x_{t-1}=\frac1{\sqrt{\alpha_t}}(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta)+\sigma_t z$ | $x_{t-1}$ | One denoising step |
| `circuit-success-probability-calculator` | quantum-computing-ethics-and-outlook | $\varepsilon=1-f_2$; $P\approx(1-\varepsilon)^D\approx e^{-\varepsilon D}$; $D=\ln(1/P)/\varepsilon$; $N_{\mathrm{gates}}=T_{\mathrm{coherence}}/T_{\mathrm{gate}}$ | $\varepsilon,f_2,P,D,T_{\mathrm{coherence}},T_{\mathrm{gate}},N_{\mathrm{gates}}$ | Error-free probability; coherence window |

### Topics with no calculator

- `de-novo-design-and-therapeutics` — all four formulas (discovery speed-up, binder excess ratio, A375 growth) are hand-worked or memorised; no calculator exists. This is the only calculator-free topic.

---

## 4. Gaps: questions no calculator can answer

These must be memorised and reasoned through by hand; no tool computes them.

### 4.1. Whole topic with no calculator

**de-novo-design-and-therapeutics** (low priority, zero exam-list coverage): hybridoma vs Mimibinder speed-up, binder excess ratios, A375 confluence, pipeline constants (106,970 ligands, 126 HLA-I, 9-mer one-hot 180 features, quantum interferometer vs Gaussian/Bernoulli, TENT-VAE, 1,000 peptides → NetMHCpan 4.2 → top-20 ELISA), and the four ethics tiles. Learn the constants; no arithmetic tool helps.

### 4.2. Conceptual / explanation questions (never arithmetic)

- E3: why self-attention suits protein sequences; mechanism over name.
- E4: why combining omics layers helps (complementary evidence, not noise cancellation).
- E9: transfer learning / fine-tuning advantage for protein prediction (taught only via the exam list; slides never introduce it).
- E14: train/validation/test split and cross-validation purpose.
- E15: role of attention in Transformers.
- E16: how a denoising diffusion model operates (forward noising untrained; reverse subtracts noise).
- All interpretation/explanation practice questions (q-3 of most topics, plus the hard explanation items).

### 4.3. Interpretation / figure-reading questions

- CASP/GDT bar chart (median free-modelling accuracy, 0–100; flat 30–41 band then steps to 57 and 87).
- Underfit / good-fit / overfit scatter; learning-rate and early-stopping curves; A375 confluence time course (0–80 h, data to ~66 h).
- pLDDT bands (>90, 70–90, 50–70, <50) vs PAE matrix (per-residue vs pairwise).
- Poll results that never render: do not quote "the audience answered X"; only the lecturer's stated intent survives.

### 4.4. Calculation questions where the exam itself needs no arithmetic

The exam carries **no calculation items** (0 of 30 analysed items ask for arithmetic). Practice questions q-1/q-2 of each topic are calculation, but on the exam the same numbers appear as memorised constants (GDT ≈ 34/41/34/30/30/41/57/87; QM9 133,885; SAMPL 437,829; 12 h → 0.5 h; BLEU 28.4 / 41.8; >1000 qubits; ~200 million proteins; 64 codons / 3 STOP; 106,970 ligands). Quote them as approximate gridline reads with units attached.

### 4.5. Traps that no calculator avoids

| Trap | Why the calculator cannot save you |
|---|---|
| Adding GDT shell percentages instead of averaging | Calculator computes the mean; you must not hand it the sum |
| Using $\log_{10}$ or dropping the minus sign in entropy | Calculator enforces base 2; you must choose it |
| Quoting poll percentages that never rendered | No tool holds poll tallies |
| Confusing pLDDT (per-residue) with PAE (pairwise) | Both are inputs; the distinction is conceptual |
| Calling system (1) "ML" because it sits inside AI | Taxonomy is a classification judgement |
| Normalising softmax over values instead of keys | Calculator axes are fixed; you must pick the key axis |
| Treating $>1000$ qubits as usable depth | $\varepsilon$ and coherence window decide, not qubit count |

---

## 5. Worked problem workflows (step-by-step procedures by question type)

These are the general procedures for each exam question type, cross-referenced to theory formulas, calculators and worked examples.

### Workflow A — Multiple choice on a named fact or best-statement stem

Applies to E1, E2, E5, E6, E7, E8, E11, E12, E13 (9 of 16 items).

1. Read the stem for the exact noun requested: database, feature, paradigm, pitfall.
2. Match the option to the slide that actually exists (omics hub s-02; AlphaFold DB screenshot s-11; one-hot vs continuous panel s-06; ten deep-learning tips s-08).
3. Eliminate any option contradicting a stated fact: AI ⊃ ML ⊃ DL; GDT on a 0–100 scale; 5 validation folds + 1 test block; attention softmax over keys; $\mathrm{GDT} = (P_1+P_2+P_4+P_8)/4$.
4. If two options survive, pick the one the lecture used, not the sharper-sounding one.
5. Do not invent an option the slides never state (E2, E5, E7, E10 name targets not printed anywhere).

**Linked formulas:** any (fact recall). **Linked calculators:** none (no arithmetic on MC). **Worked examples:** `bio6-e-ml-foundations-and-methods-1`, `bio6-e-protein-structure-prediction-1`, `bio6-e-omics-and-big-data-1`, `bio6-e-neural-networks-for-biology-1`, `bio6-e-model-training-and-validation-1`, `bio6-e-transformers-and-attention-1`.

### Workflow B — Conceptual: why it works and why it is hard

Applies to E3, E4, E9, E14, E15, E16 (6 of 16 items) plus 7 "explain a mechanism" items and discussion E10.

1. Name the mechanism in one sentence: attention links distant positions; overfitting is learned dataset-specific noise; diffusion predicts and subtracts noise; cross-validation rotates the held-out fold; chain rule factorises joint omics into marginal × conditionals.
2. Give the reason in biological terms: stochasticity across coupled scales; non-local interactions; complementary modalities capture different scales.
3. Anchor with one number or artefact: GDT 57 at CASP13 and 87 at CASP14; 5 validation folds + 1 test block; 5 reasons biology is hard; $N_{\mathrm{conf}} = 3^n$.
4. For E9 (transfer learning): pre-trained model fine-tuned for a new task; advantage = the model already encodes useful structure, so less new data is needed. Taught via the exam list, not the slides.

**Linked formulas:** attention, multi-head, positional-encoding, GDT, sequence-space, training-loss, cross-validation-error, early-stopping-gap, multiomics-factorisation. **Linked calculators:** attention-calculator, structure-score-calculator (context only). **Worked examples:** `bio6-e-diffusion-and-generative-models-1/2`, `bio6-e-ai-in-biology-framing-1`, `bio6-e-quantum-computing-ethics-and-outlook-1`, `bio6-e-transformers-and-attention-2`, `bio6-e-model-training-and-validation-2`.

### Workflow C — Combination: joining two halves of the module

Applies to E3 (neural nets + structure prediction), E4 (big data + PPI networks), P04 (omics + multiomics), P11 (AlphaFold + implicit physics).

1. Name both halves explicitly before answering: method then biological payoff, or data then model.
2. State the link in one clause: attention over distant residues; integrating modalities that capture complementary scales; sequence determines structure learned implicitly.
3. Close with the consequence the lecture drew: faster search, better coverage, structure to rational design.

**Linked formulas:** attention + GDT; multiomics-factorisation; sequence-space. **Worked examples:** `bio6-e-neural-networks-for-biology-2/3`, `bio6-e-omics-and-big-data-2/3`, `bio6-e-protein-structure-prediction-3`, `bio6-e-ai-in-biology-framing-3`.

### Workflow D — Interpretation: reading a figure off a slide

Applies to CASP/GDT bar chart, underfit/good-fit/overfit scatter, learning-rate/early-stopping curves, A375 confluence time course (drill even though 0 of 16 exam items is graph-reading).

1. Identify the axis before reading: GDT is median free-modelling accuracy on 0–100; time-course axis 0–80 h with data to ~66 h.
2. Read the trend, not just the value: flat pre-deep-learning band, then two step changes (≈57, ≈87).
3. State the comparison the figure makes: learning rate too low vs too high vs good; treated vs untreated confluence; per-residue pLDDT vs pairwise PAE.

**Linked formulas:** GDT-score; training-loss; cross-validation-error; early-stopping-gap; a375-confluence-growth. **Worked examples:** `bio6-e-protein-structure-prediction-2`, `bio6-e-model-training-and-validation-3`, `bio6-e-neural-networks-for-biology-2`, `bio6-e-de-novo-design-and-therapeutics-1`.

### Workflow E — Calculation (rare on the exam; only as recall of printed numbers)

Applies to 0 of the 30 analysed items; present in practice questions q-1/q-2 of each topic. Use calculators to verify, then memorise the result.

1. Pick the formula by what is given and what is asked (entropy → genome-information; SE → standard-error-scaling; fit → least-squares; GDT → structure-score; attention → attention-calculator; diffusion → forward/reverse-diffusion; circuit → circuit-success-probability).
2. Feed the given variables; solve for the target; sanity-check units (bits vs bytes; °C vs (°C)²; GDT 0–100 vs fraction).
3. Memorise the printed constant with its unit; on the exam quote it as approximate (gridline read) and attribute abstract-sourced numbers (BLEU, 12 h → 0.5 h).

**Linked formulas:** all twenty. **Linked calculators:** the matching calculator from Section 3. **Worked examples:** the worked example in each topic section (Section 2, item 5).

### Workflow F — Derivation (rare; e.g. Var(q·k) = d_k, OLS gradient, exponential limit)

Applies to E9-adjacent reasoning and hard practice questions (q-4 of transforms, model-training, ML foundations).

1. Write the quantity as a sum of per-term products (e.g. $s = q^\top k = \sum_i q_i k_i$).
2. Take expectation and variance; independence and zero means kill cross terms; $\operatorname{Var}(q^\top k) = d_k$.
3. Restore unit scale by dividing by $\sqrt{d_k}$; state what breaks without it (softmax saturation, vanishing gradient $\alpha_i(1-\alpha_i) \to 0$).
4. For OLS: set $\partial\mathcal L/\partial\theta = 0$; the line passes through $(\bar x,\bar y)$. For the exponential limit: $\ln P = D\ln(1-\varepsilon) \approx -\varepsilon D$.

**Linked formulas:** scaled-dot-product; OLS-least-squares; circuit-success-probability. **Worked examples:** `bio6-e-transformers-and-attention-3` (the $d_{\mathrm{model}}=512,h=8$ head-geometry example), `bio6-e-model-training-and-validation-4` (the two-point gradient derivation).

---

## 6. Quick reference: the twenty formulas at a glance

| Topic | Formula id | Name | Core LaTeX |
|---|---|---|---|
| ai-in-biology-framing | `bio6-f-ai-in-biology-framing-genome-information` | Genome information and storage | $H=-\sum p_i\log_2 p_i,\ I=NH,\ S=I/8$ |
| ai-in-biology-framing | `bio6-f-ai-in-biology-framing-sequence-space` | Sequence space | $N_{\mathrm{seq}}(n)=20^n$ |
| omics-and-big-data | `bio6-f-omics-and-big-data-shannon-entropy` | Shannon entropy per base | $H=-\sum_i p_i\log_b p_i,\ I=NH$ |
| omics-and-big-data | `bio6-f-omics-and-big-data-standard-error-scaling` | Standard error | $\mathrm{SE}=\sigma/\sqrt{n}$ |
| omics-and-big-data | `bio6-f-omics-and-big-data-multiomics-factorisation` | Multiomics chain rule | $p(V,P,M)=p(V)p(P\mid V)p(M\mid P)$ |
| ml-foundations | `bio6-f-ml-foundations-and-methods-ols-least-squares` | OLS least squares | $\beta_1=S_{xy}/S_{xx},\ \beta_0=\bar y-\beta_1\bar x$ |
| ml-foundations | `bio6-f-ml-foundations-and-methods-soft-margin-svm` | Soft-margin SVM | $L=\max(0,1-yf),\ M=2/\|\mathbf w\|$ |
| model-training | `bio6-f-model-training-and-validation-training-loss` | Training loss | $\mathcal L=\mathrm{SSE}/N$ |
| model-training | `bio6-f-model-training-and-validation-cross-validation-error` | Cross-validation error | $\bar E=\frac1K\sum_k E_k$ |
| model-training | `bio6-f-model-training-and-validation-early-stopping-gap` | Early stopping / gap | $t^*=\arg\min_t\mathcal L_{\mathrm{val}}(t)$ |
| neural-networks | `bio6-f-neural-networks-for-biology-mlp-forward-pass-softmax` | MLP forward + softmax | $\hat y=\mathrm{softmax}(\mathbf Wh+\mathbf b)$ |
| neural-networks | `bio6-f-neural-networks-for-biology-cnn-convolution-weight-sharing` | CNN convolution | $y_{i,j}=b+\sum w_{k,l}x_{i+k,j+l}$ |
| neural-networks | `bio6-f-neural-networks-for-biology-autoencoder-reconstruction-error` | Autoencoder | $\mathcal L=\frac1N\sum\|\mathbf x-\mathrm{Decoder}(\mathrm{Encoder}(\mathbf x))\|_2^2$ |
| protein-structure | `bio6-f-protein-structure-prediction-gdt-score` | GDT score | $\mathrm{GDT}=\frac14\sum_{d\in\{1,2,4,8\}}P_d$ |
| protein-structure | `bio6-f-protein-structure-prediction-sequence-and-conformation-space` | Levinthal spaces | $N_{\mathrm{seq}}=20^n,\ N_{\mathrm{conf}}\approx3^n$ |
| transformers | `bio6-f-transformers-and-attention-scaled-dot-product` | Scaled dot-product | $\mathrm{Attention}=\mathrm{softmax}(QK^\top/\sqrt{d_k})V$ |
| transformers | `bio6-f-transformers-and-attention-multi-head` | Multi-head | $\mathrm{MultiHead}=\mathrm{Concat}(\mathrm{head}_1\dots\mathrm{head}_h)W^O$ |
| transformers | `bio6-f-transformers-and-attention-positional-encoding` | Positional encoding | $\mathrm{PE}(pos,2i)=\sin(pos/10000^{2i/d_{\mathrm{model}}})$ |
| diffusion | `bio6-f-diffusion-and-generative-models-forward-diffusion` | Forward diffusion | $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon$ |
| diffusion | `bio6-f-diffusion-and-generative-models-reverse-step` | Reverse denoising | $x_{t-1}=\frac1{\sqrt{\alpha_t}}(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta)+\sigma_t z$ |
| de-novo-design | `bio6-f-de-novo-design-and-therapeutics-discovery-speedup` | Discovery speed-up | $S=t_{\mathrm{hybridoma}}/t_{\mathrm{mimibinder}}$ |
| de-novo-design | `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio` | Binder excess ratio | $R=n_{\mathrm{binder}}/n_{\mathrm{toxin}}$ |
| de-novo-design | `bio6-f-de-novo-design-and-therapeutics-a375-confluence-growth` | A375 growth | $A(t)=A_0e^{t/\tau}$ |
| quantum | `bio6-f-quantum-computing-ethics-and-outlook-circuit-success-probability` | Circuit success | $P\approx(1-\varepsilon)^D\approx e^{-\varepsilon D}$ |
| quantum | `bio6-f-quantum-computing-ethics-and-outlook-qubit-state-and-measurement` | Qubit measurement | $P(0)=|\alpha|^2,\ P(1)=|\beta|^2$ |

---

## 7. Exam-day checklist

- [ ] No arithmetic is required; quote memorised constants with units.
- [ ] GDT = average of four shell percentages, never their sum; GDT is not RMSD.
- [ ] Entropy uses log₂ and the minus sign; max 2 bits/base.
- [ ] Softmax runs over keys, weights sum to 1 over keys.
- [ ] $\sqrt{d_k}$ with $d_k = d_{\mathrm{model}}/h$, never $\sqrt{d_{\mathrm{model}}}$.
- [ ] $N_{\mathrm{seq}}=20^n$ counts proteins; $N_{\mathrm{conf}}=3^n$ counts foldings of one protein.
- [ ] Early stopping at $\min\mathcal L_{\mathrm{val}}$; training loss falling while validation rises = overfitting.
- [ ] pLDDT is per-residue; PAE is pairwise; pale off-diagonal = uncertain domain orientation.
- [ ] Decoder looks backward only (future logits $-\infty$); encoder looks both ways.
- [ ] Platform choice by $\varepsilon$ and coherence window, not qubit count.
- [ ] One shot collapses to one classical bit; probabilities are squared amplitudes.

---

*End of document. Derived solely from `src/bio6/` (module.json, topics.json, parts/*.json, calculators/*.js). No source file was modified.*
