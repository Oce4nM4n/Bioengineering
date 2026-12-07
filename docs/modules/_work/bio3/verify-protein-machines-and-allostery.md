# protein-machines-and-allostery — verification

## Errors

1. **formulas-protein-machines-and-allostery.json** — `bio3-f-…-pump-free-energy`, `workedExample.answer`: "a pump must supply 12.5 kJ/mol to move H+ **in** against the gradient" is wrong twice over. With [H+]out = 100 nM > [H+]in = 10 nM and a negative interior, inward flow is *downhill* (chemical −5.76 kJ/mol, electrical −6.75 kJ/mol, both favourable). A pump must spend 12.5 kJ/mol to move H+ **out**, back up the gradient — as the card's own step 3 already says ("the reverse direction costs +12.5 kJ/mol"). The answer sentence contradicts its own steps.
2. **examples-protein-machines-and-allostery.json** — `…-2`, step 2: "Chemical term: protons are fourfold more concentrated outside, so the chemical gradient **opposes inward movement**." False. For inward movement the chemical term is RT ln([in]/[out]) = 2500·ln(20/80) = −3.47 kJ/mol, negative *because* inward is down the concentration gradient (80 → 20 nM); it supports inward flow and adds to the −14.47 kJ/mol electrical term. (Practice q-3 applies the same rule correctly, which shows the intended convention: negative = favourable for the direction being computed.) Total −17.94 kJ/mol and the pmf alternative (185.9 mV) are correct.
3. **examples-protein-machines-and-allostery.json** — `…-1`, `alternatives[0]`: "the chemical term -5.76 kJ/mol pushes Ca2+ **outwards** (inside is tenfold depleted)" — false and self-contradictory: Ca²⁺ is tenfold more concentrated *outside*, so the negative chemical term favours inward movement. Only the electrical clause is right (inside negative attracts the cation, −11.58 kJ/mol). Net −17.3 kJ/mol inward is correct.
4. **practice-protein-machines-and-allostery.json** — `…-q-1`, step 5: "the concentration gradient (15 vs 120 mM) pushes Cl⁻ **outwards**, the negative interior **pulls it inwards**" — both halves inverted. [Cl⁻]out 120 > [Cl⁻]in 15, so diffusion drives Cl⁻ *inward* (chemical term −5.20 kJ/mol); a negative interior repels an anion, so the electrical term zFΔψ = **+**3.86 kJ/mol opposes inward movement. The math in the same step (−5.20×10³ + 3.86×10³ = −1.34×10³ J/mol, inward) and the answer are correct; the prose is not.
5. **practice-protein-machines-and-allostery.json** — `…-q-2`, `answer`: "4 x 0.18 = 0.73" — 4 × 0.18 = 0.72. With the unrounded Δθ = 0.867 − 0.685 = 0.182 the product is 0.73 (as the solution step states). Same slip in `…-q-4`'s answer ("from 0.87 to 0.69 … about 0.73 O2 released"; the rounded values give 0.72).
6. **theory-protein-machines-and-allostery.json** — the Nernst paragraph: "a tenfold change in the concentration ratio shifts the reversal potential by about 60 mV" carries no valence condition. 60 mV/decade is the z = ±1 value (59 mV at 25 °C); for Ca²⁺ it is 30 mV. Correct: "about 60 mV per decade for monovalent ions (30 mV for a divalent ion)".
7. **theory-protein-machines-and-allostery.json** — details block: "the number of protons per ATP is set by the c-ring stoichiometry, which is small in the Mycobacterium enzyme compared with mammalian F₀". Unsupported by the notes (p-21 records no c-ring stoichiometry) and wrong as stated: mammalian mitochondrial F₀ is also c8 (Mtb is c8); the larger rings are E. coli/yeast c10, and per H⁺/ATP the Mtb enzyme is the less efficient. Correct: "set by the c-ring stoichiometry divided by the number of catalytic sites (c8/3 for the Mtb enzyme)".

## Checks passed

Re-derived independently (Nernst / transport free energy / Hill); all correct:
- RT/F = 2500/96485 = 25.91 mV; 2.303·RT/F = 59.7 mV (monovalent 59 mV/decade, divalent 29.8 mV/decade).
- Formula card 1: E_K = 25.91 × ln(5/140) = −86.3 mV (ln(5/140) = −3.332).
- Formula card 2: H⁺, 100 nM out / 10 nM in, −70 mV: −5.76 + (−6.75) = −12.5 kJ/mol.
- Formula card 3: 2.0^2.8 = 6.96 → θ = 0.874; p90 = 3.5 × 9^0.357 = 7.67 kPa.
- Example 1: E_Ca = +29.8 mV; E'_Ca = +20.9 mV; ΔE = −9.0 mV; ΔG_in = −5756 − 11578 = −17.3 kJ/mol; substitution check 2×96485×0.0298 = +5751 J/mol.
- Example 2: ΔG_H⁺ = −3.47 − 14.47 = −17.94 kJ/mol; 8/3 = 2.67 H⁺/ATP → 47.8 kJ/mol per ATP vs 45 required (surplus 2.8); 10 mmol H⁺ → 3.75 mmol ATP; 0.010×17.94 = 0.00375×47.836 = 179 J both ways; pmf 35.9 + 150 = 185.9 mV → 17.9 kJ/mol; minimum 45/17.9 = 2.51 H⁺/ATP = 94 % of the limit.
- Example 3: θ7.8 = 0.896, θ6.8 = 0.653, Δ = 0.243 → 0.97 O₂ per tetramer; p90 = 3.0 × 9^0.4545 = 8.15 kPa (cross-check 9.02/10.02 = 0.900).
- Practice q-1: E_Cl = −53.9 mV; E'_Cl = −35.9 mV; shift +18.0 mV; ΔG_in = −1.34 kJ/mol (inward).
- Practice q-2: θ = 0.867 then 0.685; Δθ = 0.182 → 0.73 O₂ per tetramer.
- Practice q-3: ΔG_out = −4.02 + 17.37 = +13.34 kJ/mol; 10/3 = 3.33 H⁺/ATP → 44.5 kJ/mol; margin 5.5 kJ/mol (11 %); pmf cross-check 13343/96485 = 138 mV.
- Algebra of all rearrangements (Nernst ratio form, Δψ and ratio forms of ΔG_pump, Hill p_O2, P50 and log-linear forms) checks out.
- Source attributions confirmed against the notes: p-06 quote verbatim (speaker note) and three-panel mechanism; p-19 α = pH 7.5 / σ = pH 6.8, 1965 Nobel, PDB 1IGT, five or six sigmoids, high-affinity shading; p-20 Hoog-Jensen Nature 2024, glucose/phenylalanine clamp, two blue barrels, four illegible data panels; p-21 6XPD/MTQ1, 10 nm scale bar, F₁/F₀, γ+ε+, αβ, c-ring, Stator, SC, ATP carrier, MATEH, opposite rotation; p-22 liposomes/micelles/bilayer sheets + inverted K⁺ gradients; p-23 MOSFET S/D/G, Cl⁻/K⁺, "Time (ms)" on both graphs, steep rise + exponential-like decay, partly legible annotations; p-25/26 poll options verbatim, all four at 80.0 % on the results screen; p-28 rate = e^(−E_a/RT), RT ≈ 2.5 kJ/mol.
- ATP synthase roles in the theory (F₀ in the membrane/c-ring driven by the gradient, F₁ αβ head making ATP) match the slide's structural labels and standard biochemistry; the survey's one-line p-21 concept swaps F₁ and F₀ — the topic is right, the survey line is not.

## Not verifiable

- p-06 Panel 2 label attachment: the theory caption assigns "Conform changes → more dipoles" and "Voltage clamp experiment" definitively, but the notes say the leader-line geometry is too small to say which label attaches to which element.
- "question 5c: 25 residues, 19 alternatives each" (library sizing) — the design topic is not among the supplied notes.
- c-ring stoichiometry of the Mtb F₀ — not on the slide per the notes (see error 7).
- Poll result numbers: the notes' p-26 Concept line says the audience split 80.0 %/20.0 %, while their Quantitative and Figures lines say all four options read 80.0 %; the theory follows the latter.
- Whether Monod's 1965 Nobel was formally awarded "for allostery" — the notes give only the year and the "second secret of life" title.
