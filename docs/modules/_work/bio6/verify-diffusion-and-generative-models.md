# diffusion-and-generative-models — verification

## Errors

1. **theory-diffusion-and-generative-models.json — first figure SVG ("Introducing noise")**: the rendered step labels are **2, 3, 4, 5** above the 2nd–5th image tiles (`<text x="168">2</text> … <text x="438">5</text>`), but the slide prints **1, 2, 3, 4** above those tiles (s-13 p-077: "step indices 1, 2, 3, 4 above the 2nd–5th upper tiles"), and this file's own caption says "step numbers 1–4 printed above the 2nd–5th tiles". Fix: change the four SVG labels to 1, 2, 3, 4. As drawn, every transition carries the wrong step index and the figure contradicts its caption.

2. **theory, first `p` block**: "the Midjourney gallery shows the same idea as style breadth and anachronistic mash-ups (a woman surfing; an Einstein-like man beside a gold sports car)". s-13 puts those two images on the untitled slide p-075 ("examples of Midjourney-style image generation"); the slide titled *Midjourney* (p-076) is the teal style-breadth gallery (architecture, machinery, interiors) and does not contain them. Fix: attribute them to the Midjourney-style output slide, not to the gallery.

3. **practice-diffusion-and-generative-models.json, id `bio6-q-diffusion-and-generative-models-3`, answer (c)**: "the trajectory **cannot** wander". Self-conditioning stabilises the trajectory; it does not forbid drift. Fix: "helps keep the trajectory from wandering" (the theory's softer wording is correct).

4. **theory, `details` block "Deeper: …"**: "the ELBO … decomposes into a term matching the reverse process to the true posterior **plus** a divergence between the forward posterior and the model's reverse distribution" names the KL term twice. Correct statement: ELBO = prior-matching term + reconstruction term + KL(q(x_{t-1}|x_t,x_0) ‖ p_theta(x_{t-1}|x_t)); the simplified noise-MSE objective stands in for the reconstruction term. Minor wording, but a student repeating it mis-states the decomposition.

5. **theory, RFdiffusion figure 2**: the reverse chain's start box is labelled **Xₜ** in the SVG and in the caption ("reverse generative right to left from Xₜ to X₀"), while the slide and the surrounding prose use **X_T** (s-13 p-078: "reverse chain runs from X_T to X_0"). Fix: label the box X_T; keep X_{t-1} only in the single-step equation.

## Checks passed

Re-derived every numeric claim (own route where possible); all agree.

- **Card `…-forward-diffusion` worked example**: bar α_2 = 0.98·0.95 = **0.931**; √0.931 = **0.96488**, √0.069 = **0.26268**; x_2 = 0.77190 − 0.31522 = **0.45669** (0.457); L = (−1.2+1.1)² = **0.01**.
- **Card `…-reverse-step` worked example**: x_t = 0.77460·0.5 + 0.63246 = **1.01975**; noise weight 0.05/0.63246 = **0.07906**; bracket **0.95650** → /0.97468 = **0.98135**; +√0.05·0.5 = 0.11180 → x_{t-1} = **1.09315** (1.093).
- **Example 1** (β = 0.04/0.06/0.10): bar α_3 = **0.81216**; weights **0.90120 / 0.43341** (squares sum to 1.00000); x_3 = 1.35180 + 0.21670 = **1.56850**; L = 0.15² = **0.0225**; x̂_0 = 1.41681/0.90120 = **1.57215**, error **+0.07214** (= √(0.18784/0.81216)·0.15 = 0.07214); SNR = 0.81216/0.18784 = **4.32**; noise contribution 0.2167 = 14 % of 1.5.
- **Example 2** (β_2 = 0.20): roots **0.84853 / 0.52915 / 0.89443 / 0.44721**; x_2 = 1.69706 + 0.58207 = **2.27912**; x̂_0 = 1.96163/0.84853 = **2.31180**; x_1 = 2.05234/0.89443 − 0.22361 = **2.07098**; x_1(z=0) = **2.29459**; gap **0.22361**. Independent check: with ε_θ = ε = 1.1 the mean is **2.08330**, identical to the true posterior mean [√0.9·0.2·2.0 + √0.8·0.1·2.27912]/0.28 = 2.08330; noise-error factor 0.37796/0.89443 = 0.42258 → gap 0.2113. Substituted form √(0.72/0.8)·2.0 + √(0.28/0.8)·0.67143 − 0.22361 = 2.07098. DDIM variant 0.94868·2.31180 + 0.31623·0.6 = **2.38290** (larger than 2.29459, as stated).
- **Example 3**: 1.5 + 6.0 = **7.5 s/step**; ×200 = **1500 s = 25 min/design**; ×500 = **750 000 s = 208.33 h = 8.68 GPU-days**; ÷8 GPUs = 93 750 s = **26.04 h = 1.09 d**; 8×26.04 = 8.68×24 = 208.3 h; 26.04/720 = **3.6 %**; 6 months / 1 month = **6×**; calls 500×400 = **200 000** (100 000 per model); 50-step variant 375 s/design, 187 500 s = 52.08 h, **6.51 h** on 8 GPUs (4× cut). RF = 6.0/7.5 = **80 %** of the step. Units (s → h ÷3600 → days ÷24 → GPU-days) all consistent.
- **Practice 1** (β = 0.15): ln0.5/ln0.85 = **4.265** → smallest t = **5**; bar α_4 = **0.5220**, bar α_5 = **0.4437**; weights **0.6661 / 0.7459**; x_5 = 0.7993 − 0.3729 = **0.42641**; x̂_0 = 0.57558/0.66611 = **0.86411**; error **−0.33593** (= 1.11976·(−0.3)); matches "0.3359 below 1.200".
- **Practice 2**: Var(x_0|x_t) = (1−ᾱ)/ᾱ = **0.25** (ᾱ=0.80) and **4.00** (ᾱ=0.20), ratio **16**; error gains 0.5× and 2.0×; ε-target variance 1 at all levels; DDIM z = 0. All as stated.
- **Practice 4** (β = 0.15/0.25/0.35): bar α_2 = **0.6375**, bar α_3 = **0.414375**; roots 0.76526 / 0.60208 / 0.80623 / 0.86603; σ_3 = **0.59161**, σ_2 = **0.5**; x_3 = 0.64372 + 0.30610 = **0.94982**; x̂_0 = 0.75851/0.64372 = **1.17832** (+0.17832 = 1.18881·0.15); x_2 = 0.83548/0.80623 − 0.23664 = **0.79966**; x_1 = 0.57127/0.86603 + 0.4 = **1.05965**; deterministic x_2 = **1.03630**, x_1 = **0.93290**; gap **0.12675** = (−0.23664/0.86603 + 0.4), matches 1.05965 − 0.93290.
- **Slide claims vs s-13/s-14**: 5 image states + 4 predicted-noise tiles at 4 "−" nodes (p-077); forward N(0,1) → X₁…X₅ → Protein Structure, reverse X_T → X₀, self-conditioning equation X_{t-1} → RF → X_0 → inpaint(X_0, X_0+ε) → X_{t-1} (p-078); four conditioning objects Symmetric Noise (C₂ bundle) / Binding Target / Functional Motif / Symmetric Motif (p-078); three-stage de novo workflow (p-079); Nobel 2024 to Baker, Hassabis, Jumper (p-080); Nature 620, 1089–1100 (2023), published 11 July 2023 (p-082); hybridoma 6 months vs mimibinder 1 month = 6× (p-083); snake-venom toxin neutralisation (p-084); crayon "Person walking through New York" (p-073). All supported.
- **Consistency**: same symbols (x_0, x_t, ᾱ_t, β_t, ε_θ, σ_t), same notation and same overlapping numbers across theory, cards, examples and practice; reverse-step and forward-step formulas identical in all four files.

## Not verifiable

- Whether the RFdiffusion paper was literally "one of the papers behind" the 2024 Chemistry Nobel: s-14 p-080 gives only the three laureates, so the causal link is outside the notes.
- Slide visuals beyond the printed values transcribed in s-13/s-14 (fonts, colours, arrow geometry, exact tile artwork).
- Example 3's premise (one RoseTTAFold call per reverse step, 1.5 s + 6.0 s per call, T = 200, 8 GPUs, 500 designs) is scenario data, not a slide fact; the notes only show RoseTTAFold feeding the denoising model, so the "one RF call per step" counting rule is internally consistent but not source-verifiable.
