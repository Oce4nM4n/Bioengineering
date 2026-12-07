# model-training-and-validation — verification

## Errors

1. **formulas-model-training-and-validation.json — `bio6-f-model-training-and-validation-training-loss`, `rearrangements[2]` ("the gradient, read off one weight update").** Spurious minus sign. It prints `∇_θ L(θ_t) = -(1/η)(θ_t − θ_{t+1})`. From the card's own update rule `θ_{t+1} = θ_t − η ∇_θ L(θ_t)` one gets `θ_t − θ_{t+1} = η ∇_θ L`, so the correct identity is **`∇_θ L(θ_t) = (θ_t − θ_{t+1})/η`** (no minus). The card's own worked example proves the error: with ∇ = (2.0, −1.0), η = 0.1, θ_t = (0.50, 0.50), θ_{t+1} = (0.30, 0.60), the printed formula returns (−2.0, +1.0), the opposite of the stated gradient.

2. **examples-model-training-and-validation.json — `bio6-e-model-training-and-validation-1`, `alternatives[1]`.** "grad L = -(theta_t - theta_{t+1})/eta = (0.0240, -0.0150), the same vector." With the minus sign the left side equals (−0.0240, +0.0150), not the vector quoted. Removing the minus gives (0.80−0.7988, 0.60−0.60075)/0.05 = (0.0012, −0.00075)/0.05 = (0.0240, −0.0150), so the quoted vector is right and only the written equation is wrong. Same defect as error 1.

3. **theory-model-training-and-validation.json — list "Why biology is hard for AI", items 3 and 4 (unsupported numbers).** "each new label costs months" and "tens of thousands of features per sample" appear nowhere in the source. The slide (s-08 p-044) lists only five reason names — noisy data, few labels, expensive experiments, high dimensionality, physics constraints — with no numeric values. Either drop the invented figures or mark them as illustration, not slide content.

## Checks passed

Re-derived every numeric claim (values recomputed independently):

- **Training loss card worked example** (3 samples): residuals 0.5, −0.4, 0.9; squares 0.25+0.16+0.81 = 1.22; L = 1.22/3 = 0.4067 ≈ **0.407**; step (0.50,0.50) − 0.1(2.0,−1.0) = **(0.30, 0.60)** — all correct.
- **Cross-validation card worked example**: sum 2.30 → mean **0.46**; deviations −0.06, +0.09, −0.16, +0.14, −0.01, squares 0.0036+0.0081+0.0256+0.0196+0.0001 = 0.0570; s = √(0.0570/4) = **0.119 ≈ 0.12**; fold range 0.30–0.60.
- **Early-stopping card worked example**: val minimum **0.35 at epoch 20**; gap(20) = 0.35−0.25 = **0.10**; gap(30) = 0.42−0.12 = **0.30**.
- **Example 1** (4 DNA sequences): residuals 0.08, −0.10, 0.12, 0.03; SSE = 0.0317; L = 0.0317/4 = **0.007925**; RMSE = √0.007925 = **0.0890**; step (0.80,0.60) − 0.05(0.0240,−0.0150) = **(0.7988, 0.60075)**; η = 5.0 → Δw₁ = 0.12, w₁ = **0.68**, step 100× longer. The `alternatives[0]` variance-identity check also verifies exactly: ȳ = 0.695, f̄ = 0.6625, 0.1289 + 0.041675 − 2(0.07155) + 4(0.0325)² = **0.0317**.
- **Example 2** (solubility): 400/5 = **80 per fold**, 4×80 = **320 trained**, 400+100 = 500; ridge sum 2.65 → **0.530**; GB sum 3.08 → **0.616**; ridge s = √(0.0110/4) = **0.052**; Δ = 0.086 > 0.052; RMSE 0.530 → **0.728**, RMSE 0.616 → **0.785**; 10^0.728 = **5.3**, 10^0.785 = **6.1**; GB s = √(0.00372/4) = 0.030 ✓; paired differences −0.09, −0.10, −0.05, −0.08, −0.11 average to **−0.086**; 0.728/6 ≈ 12 % ✓.
- **Example 3** (binding energy): val min **0.55 at epoch 20**; gap(20) = **0.17**; gap(25) = 0.38; gap(30) = **0.69**; RMSE(20) = √0.55 = **0.742**, RMSE(30) = √0.84 = **0.917**; patience threshold 0.55+0.05 = 0.60, L_val(25) = 0.62 > 0.60 → **stop at 25, keep epoch 20**; RT(298 K) = 0.001987×298 = **0.592 kcal/mol**, exp(0.74/0.592) = exp(1.25) = **3.5-fold**; alternatives' RMSE values 0.849 / 0.742 / 0.787 ✓.
- **Practice 1** (CRISPR): residuals 0.07, 0.07, −0.09, 0.04, 0.04, 0.03; SSE = 0.0220; L = 0.0220/6 = **0.003667**; RMSE = **0.0606**; step → **(0.4400, 0.15625)**; η = 2.5 → **(0.35, 0.2125)**, 10× longer step.
- **Practice 2** (Tm): 300/5 = **60 per fold**, **240** trained; k-mer sum 32.95 → **6.59**; thermo sum 36.85 → **7.37**; s = √(0.5570/4) = **0.373**; Δ = 0.78 > s; RMSE = √6.59 = **2.57 °C**; 68.4 ± 2.57 → **65.83 / 70.97 °C**; 2.57/0.5 ≈ **5**; k-mer wins all five folds.
- **Practice 3** (fermentation): val min **15.6 at epoch 24**; gap(24) = **6.5**; gap(30) = 11.8; gap(36) = **18.8**; RMSE(24) = √15.6 = **3.95 g/L**; RMSE(36) = √21.9 = **4.68 g/L**.
- **Practice 4** (derivation): θ* = 2.775/0.625 = **4.44**; residuals 0.09, −0.03; L_min = 0.009/2 = **0.0045**; RMSE = **0.0671**; ∇L(4.00) = −(0.05+0.225) = **−0.275**; L(4.00) = **0.065**; step → **4.0275**, L = (0.193125²+0.279375²)/2 = **0.0577**; η = 2.0 → **4.55**, L = (0.0625²+0.1125²)/2 = **0.0083** (1.84× the minimum); step 0.55 = 20× 0.0275.
- **Units**: every MSE carries squared target units ((log10)², (°C)², (kcal/mol)², (g/L)²), every RMSE carries target units, all count/fold quantities are dimensionless, and the 10^0.728 and exp(ΔG/RT) conversions are the right factors. No 10³/10⁶ slips found.
- **Against the source**: one-hot (1,0,0)/(0,1,0)/(0,0,1) and continuous (0.00,0.57,1.00) / (0.96,0.42,1.00) with the stated channel colours, 5 folds + 1 test block and 2 dashed rules in panel a, panel-d underfit/good-fit/overfit, panel-e curve colours and shapes, panel-f monotone-training/falling-then-rising-validation with the dashed line at the validation minimum, the autoencoder R,G,A,D,I → R,G,A,E,I, and all three poll option sets (p-036/037, p-038/039, p-040/041) with the correct options A/B/A — all match s-06/s-07/s-08.

## Not verifiable

- **Poll vote shares**: every results slide carries the unrendered `##.##%` placeholder, so which option the class actually chose cannot be checked; only the option wording could be verified.
- **"the method-selection flowchart of the previous section"** (theory, first paragraph): no such figure appears in s-06/s-07/s-08, and the referenced section was not supplied.
- **"log10 S spans roughly 6 decades"** (example 2, verification): a rule of thumb not in the slides and not checkable from the notes; the derived 12 % arithmetic is correct.
- **"each new label costs months" / "tens of thousands of features per sample"**: no source in the notes (see error 3); their truth cannot be checked here.
- **SVG geometry** of the two theory figures: these are redrawings from the notes' descriptions, so bar lengths and curve shapes cannot be pixel-checked; only the counts and colours the notes record were verified.
