# BIO5 — verification report

## Verdict

**Errors found that must be fixed.**

The spine is sound: 10 topics, each with a theory section, 3 formula cards, 3 worked examples and 3–4 exam/practice questions (41 in all); every exam bullet E1–E17 and quiz item B01–B20 is claimed by a topic; priorities track exam-analysis.md; the six interactives sit on their topics and mostly use their topics' own equations. But publication should wait on three things: (1) the unresolved 10⁸/10⁹ exercise target, where the growth-kinetics table contradicts the module's own published graded answers (M1); (2) 67 numeric/chemical errors carried from the ten per-topic reports, several of which change a graded answer; (3) eight module-level framing, attribution and unit errors (M2–M8).

## Errors

Shorthand: T/F/E/P = `src/bio5/parts/{theory,formulas,examples,practice}-<topic>.json`; GK growth-kinetics, TX microbial-taxonomy, MM microbial-metabolism, CC carbon-and-climate, MP microbial-planet, OM omics-and-microbiomes, BF biofilms, EV evolution-and-gene-transfer, AR antibiotics-and-resistance, AH applications-and-hazards.

### Module level

- **M1 — 10⁸ vs 10⁹ (grade-relevant).** `module.json` priorityNotes and exam-analysis.md both say the mixed-culture target is 10⁹ (and "use 10⁹"), and `calculators/01-batch-growth.js` example 1 prints N₀ ≈ 1e6 for A at t = 9.97 h. The GK Exercise-5 inoculum table is built on the 10⁸ reading (log₁₀N = 8): A 2.16e5 and B 4.66e2 at 8.86 h; A 1.05e5 and B 1.10e2 at 9.9 h — 10× below exam-analysis's graded answers for B05/B06 (≈1.05e6 and ≈1.12e3 at 9.9 h for a 10⁹ target). Arithmetic favours 10⁹: "about 9.9 h" = culture C (g = 20 min) reaching 10⁹ (29.9 × 20 min = 9.97 h), matching B04. Rebase the GK table on 10⁹/9.9 h. Note the two secondary sources also conflict (exam-analysis: the sheet says 10⁹; verify-GK quoting s-14: "all three cultures reach 10⁸ cells/ml … after about 9.9 hours") — the sheet PDF decides.
- **M2 — E6.** `module.json` lists "iron fertilisation and glacial rock flour" as **not asked at all**, yet exam bullet E6 asks "How can CO₂ absorption of the ocean be facilitated?" and `topics.json` carbon-and-climate cites E6 as evidence for **high** priority. Those two are the answer to E6. Remove them from the not-asked list and revise them as examinable.
- **M3 — item ids and verbatim quotes.** Topic exam notes label quiz items **BIOS-09…12** (MM) and **BIOS-14…17** (BF); exam-analysis.md requires **BIO5-xx** (letter O is an error). MM/AR/MP theory also quote exercise questions verbatim although exam-analysis says "quote corrected or paraphrased, never verbatim", and only ex5 p-1 (Q1) is transcribed in the notes.
- **M4 — sim without a card.** `sims/03-methane-budget.js` is hosted by CC and MM, but neither topic's cards state its model (Monod oxidation, first-order escape, steady-state pool). Add a card or say in the sim that it extends the cards (the thermodynamics do agree: n = 8, ΔE = 0.17 V, ΔG = −131 kJ/mol CH₄ in MM's redox card and the sim).
- **M5 — mis-attached calculator.** `calc-molecular-clock` is attached to EV, whose cards cover mutation supply, selection and kill curves — no clock content. Attach it to TX only (its equations match TX's card exactly).
- **M6 — unit/model clash.** AH example 1 treats N as a cell count in a 5000 mL vessel (P = Y·N = 20.97 g, c = P/V = 4.19 g/L), while `calc-batch-growth` labels N "cells per mL" and still reports P = Y_{P/X}·N in grams; the card's own note admits it. Also Y_{P/X} is "per unit biomass X **consumed**" in AH's card but "per cell / biomass produced" in the calculator and in the card's own P = Y_{P/X}·N.
- **M7 — Shannon base.** MP's card works in log₁₀ while its examples and `sim-community-diversity` work in ln/nats (H_max = ln S); the same H is quoted two ways across the module (and the card's "larger by 2.303" is backwards — error 28).
- **M8 — μ.** μ = specific growth rate in GK/MM/AH and the calculator, but EV's first equation block uses μ for growth rate *and* mutation rate (EV's cards use μ = mutation probability, μ_g = growth rate).

### Per-topic (merged; re-derivations in the ten `verify-*.md`)

**GK**
1. F `bio5-f-growth-kinetics-exponential-growth` workedExample.answer — "the sheet's 'about 9.9 hours'" is attached to the 10⁹ solve; per s-14 the sheet's 9.9 h belongs to the 10⁸ target. Theory says 8.86 h↔10⁸, 9.97 h↔10⁹; card and theory disagree. Resolve with M1, then label the attribution correctly.
2. Same card, commonMistakes[3] — 2.303 **divides** μt in the base-10 form but **multiplies** Δlog₁₀ when solving for μ (μ = 2.303 Δlog₁₀ N / Δt); the card states the inverse.
3. F `…-generation-time` assumptions[1] + commonMistakes[2] — under N(t+g) = 2N(t), g *is* the population doubling time; warn against reading g as a generation count or a target time instead (contradicts the calculator's own "ln2 = μg").
4. E `…-examples-3` commonMistakes[1] — dividing the log-plot slope by 2.303 gives exponent 0.716, not 3.800: a factor 2.303² = **5.30** too small, not 30.
5. Same example, commonMistakes[0] — mistake and consequence point opposite ways: using the seed density (1.12e8) gives 5.0e9 at harvest (10× too many); 5.0e7 (10× short) comes from taking the post-mixing density (1.12e7) as the seed.
6. P `…-practice-4` note — 0.967/0.1824 = **5.30×**, not 5.5×.
7. F card 1 workedExample.steps[0] — 0.693/0.333 = 2.081; 2.079 needs g = 1/3 h exactly.
8. P `…-practice-2` solutionSteps[1] — (8.8751 − 5.7782)/3.5 = 0.88483 → **0.8848**.
9. T figure binary-fission SVG step 1 — one chromosome drawn, labelled "1. Chromosome duplicated"; draw two copies or relabel.

**TX**
10. F `…-molecular-clock` workedExample/answer — split age **5.6e6 yr** (5.556e6 exactly); the 5.5e6 comes from rounding d = 12/900 to 0.0133 before dividing. The related 1.11e7 one-sided figure is right; `calc-molecular-clock` already prints 5.6.

**MM**
11. T "Aerobic respiration overall" caption — "30–32 ATP … classical" is backwards: 30–32 is the **modern** accounting (2.5/1.5 → 32); classical (3/2) gives 38 gross, 36 net. Contradicts the card.
12. F `…-atp-yield` assumption 2 vs workedExample step 3 — the ADP/Pi import cost is already inside a = 2.5, b = 1.5; drop one treatment; if the 2 ATP stays, "roughly 15 times" must become 32/2 = 16.
13. E `…-examples-3` alternatives[0] — electron balance wrong: CH₂O carbon is at OS 0, 4 e⁻ to CO₂ (+4) balances 4 e⁻ into CH₄ (−4), so the split is 1:1, not 2 CO₂ per CH₄; the 8 e⁻ half-reaction applies only when CO₂ is the carbon source.
14. T "Three routes to energy" item 1 — with H₂S as donor the product is S⁰ and **no O₂** is released.
15. T "Going deeper" — 3 H⁺/ATP gives the classical 36–38, not 30–32 (≈4 H⁺/ATP); the gap comes from no ETC → no proton motive force → substrate-level phosphorylation only.
16. T carbon-cycle table "Slide p-20 label" — add the "Aquatic animals" box (or drop the row label); "Earth's crust, rock formation" is a plain-text annotation, not one of the slide's boxes.
17. E `…-examples-1` units — "kJ per mol H₂ (equivalently per mol electrons)" is false: 237.4 vs 118.7 kJ.
18. Same example, verification[3] — −237 kJ/mol is ΔG (Gibbs) of combustion, −286 kJ/mol is ΔH. Do not conflate them.
19. P `…-practice-2` answer (c) — accumulated H₂S inhibits S⁰ and sulphate reduction; the correct condition is "Fe³⁺ depleted and sulphide low".
20. T terminal-acceptor table nit — with S⁰/H₂S −0.27 V vs CO₂/CH₄ −0.24 V, S⁰ sits below methanogenesis, so methanogenesis is not the bottom of the ladder as the rows list it.

**CC**
21. F `…-ocean-acidification` (variables, summary; carried into T, E1, P q2 iv) — 0.717/4.52 µM are the Ca²⁺ **required** for calcite saturation, not ambient free Ca²⁺ (seawater free Ca ≈ 10 mM, pH-independent); the 6.3× ratio is right. `module.json` overview repeats the "free-calcium" framing.
22. F `…-acrylic-acid-pka` commonMistakes[1] — 10^(4.4 − 8.1) = **2.0e−4**, not 5e−4 (the 5.01e3 forward value used elsewhere is right).
23. F `…-methanisation-stoichiometry` workedExample step 1 — 400 mol/h × 2.0 g/mol = **0.80 kg/h**; 0.81 kg/h needs M = 2.016.
24. P `…-practice-1` (c) — "still to be added from 1994" = 10^−7.8 − 10^−8.104 = **7.98e−9 mol/L**; 9.23e−9 is the total 1751→2100.
25. E `…-examples-3` verification[2] — "the scale of the DTU TBR1 pilot reactor" is unsupported; p-48 gives no reactor volume, loading, gas composition or conversion.
26. T life-cycle block — the slide's coccolith-free haploid reading is not supported by the notes (ambiguous ploidy glyph, s-02 p-12); drop the slide attribution.
27. P `…-practice-2` (iv) — "uM" → "µM".

**MP**
28. F `…-shannon-diversity` commonMistakes[0] — "log10 values are larger by a factor ln 10 = 2.303" is backwards: H_log10 = H_ln/2.303 = 0.447 for the card's own pond example (H_ln = 1.0297). (See M7.)
29. T theory[0] "Microbial biodiversity has two halves" — "100 cells of one species and 100 cells of 100 species have identical richness" is false (richness 1 vs 100); use the same richness with different proportions (50/50 vs 95/5, both S = 2, H = 0.693 vs 0.198).
30. T "Going deeper" + E `…-examples-3` verification — the KS **soil** bar (≈6,900) has the largest error bar; the KS sediment bar (≈9,500–9,800) has a small one. Reverse the claim.
31. Presented as slide-sourced but absent from the notes: 5 × 10³⁰ bacteria on Earth (T intro); ">20 terminal electron acceptors" (T, P q1); "70–90 % of BGC chemistry unknown" (T); the quoted exam Questions 2 and 3 (T exam note — only ex5 p-1 is transcribed); "dental plaque is a four-genus ecosystem" (the slide names five genera in four colour groups).

**OM**
32. F `…-number-of-doublings` workedExample step 3 — 2^29.9 = 1.002e9 ≈ **1.00e9**, not 1.07e9 (that is 2^30); the clause after "/" is garbled. Contradicts MP's 2^30 = 1.074e9.
33. Same card, step 2 — 29.9 × 0.333 = 9.96 h; 9.97 h needs g = 20/60 unrounded (29.897 × 1/3 = 9.966).
34. F `…-average-gene-length` variables — L_gene and L_genome declared unit "1" while every answer is bp/kbp; declare "bp".
35. Same card, assumptions[0] — L_genome/n_genes equals mean CDS length only if intergenic/repeat DNA is negligible; say that, or say bp per gene includes spacers.
36. Same card, commonMistakes[1] — 5e3/4500 = **1.1 bp per gene**, not ~5.
37. T figure FMT workflow — arrows point up but boxes run 1 (top) → 4 (bottom); number 1→4 bottom-up or point the arrows down.
38. P `…-practice-4` solutionSteps[2] — 0.01 is a fraction of **cells**, not bp; compare 1.43e8 cells/ml with 1.43e6 CFU/ml (100-fold).

**BF**
39. T MIC equation, "Anode" — `4Fe → 4Fe²⁺ + 8e⁻` (not 4e⁻); breaks the 8 e⁻ cathode balance and doubles every derived mass and pit depth. Contradicts the F card, E3 and P q3.
40. T same block, "Precipitate" — `Fe²⁺ + H₂S → FeS + 2H⁺`; "4Fe²⁺ + H₂S → FeS" is the slide's schematic, not balanced.
41. T same block, "SRB" — `SO₄²⁻ + 10H⁺ + 8e⁻ → H₂S + 4H₂O` (8 e⁻), as in the F card and worked examples.
42. T figure vs prose — the SVG has no blue band (H₂S bottoms in the tan band); add a cyan band or reword; also the aerobic-heterotroph label sits at x = 244 while the red rods are at x ≈ 350 (prose says oxic edge), and the caption calls a left-to-right cross-section "three stacked metabolic zones".
43. E `…-examples-1` commonMistakes[0] — t ~ L/D is not a time (s/m); the numbers give 6.25e5, i.e. 4000× (1/L) **larger** than the correct 156 s, not 250× smaller.
44. Same example, commonMistakes[1] — the factor is **10¹²** (µm² → m²), not 10⁶.
45. P `…-practice-4` answer (b) and step 4 — H₂S is highest in the yellow anoxic band, falls through the tan band to a minimum in the cyan band just inside the oxic boundary; SOB sit at the yellow–orange interface; H₂S and O₂ meet at the oxic boundary; the O₂ minimum is just outside the dashed line.
46. Same question, answer (a) — with D Δc/L = q L, oxygenated depth L_ox ≈ √(DΔc/q) is thickness-independent; thicker slab grows the anoxic core, per-volume demand unchanged.
47. P `…-practice-3` — add M(Fe) = 55.85 and M(FeS) = 87.92 g/mol to the question (needed for 8.94 mg and 3.52 mg).
48. F `…-diffusion-time` variables — L is in µm while D is m²/s and t is s; unit must read "m (convert from µm)".

**EV**
49. T first equation block — μ is used for two quantities: n = μt/ln2 needs the growth rate (h⁻¹), M = Nμ and 1 − (1−μ)ⁿ need the mutation rate (dimensionless). Use n = t/g = μ_g t/ln2 with μ_g = 0.693/g (as the F card does). (M8.)
50. T opening — "re-rolls the dice thousands of times a day" is two orders high: a lineage at g = 10–20 min divides 72–144 times/day.
51. F `…-mutation-supply` workedExample — M is not constant over 24 h (N grows 2^72): M = 1 per generation at t = 0, ≈4.7e21 per generation at 24 h, cumulative ≈9.4e21; E1 and P q2 correctly evaluate at the final N.
52. T kill-curve SVG x-axis — the "5 h" label and the antibiotic-removal line are drawn at x ≈ 90 ≈ 8 h on the printed scale; move to x ≈ 65 or add 10/15 h ticks. AR uses the slide's 5 h; the two topics must show one curve.

**AR**
53. F `…-ks-condensation` (latex, assumptions, workedExample) + T caption — methylmalonyl-CoA is **4 C**; the carbon lost as CO₂ is the **carboxyl carbon (C1)** and the product keeps a methyl branch. "the third carbon of the extender leaves as CO₂" and the drawn equation are not carbon-balanced.
54. Same workedExample + T PKS paragraph — "3 + 2 × 4 = 11 carbons" omits four methyl branches (15 C); and 6-dEB is a 14-membered macrolactone (13 ring C) with a methylmalonyl extender in all six modules — flag the slide conflict.
55. P `…-practice-3` — extender is 4 C, not 3: loaded 18 C = chain 14 C (10 backbone + 4 methyl) + 4 CO₂; truncated 8 C (6 backbone + 2 methyl), 2 mol CO₂; (d) 6 extender modules, n = 2 + 2×6 = 14 backbone C, 6 mol CO₂ (26 loaded).
56. Same question (c) — the question says Module 4's AT still loads the extender, so CoA-SH released = **3 mol** (one per AT loading) while CO₂ = 2 mol; state the convention or correct the count.
57. P `…-practice-4` step 4 + T VanA equation — VanH (Ddh) epimerises D-Ala-D-Ala → D-Ala-D-Lac; VanA (Ddl) **ligates** D-Ala onto D-Ala-D-Lac. Label the arrow VanHAX.
58. T key takeaway — "every class commercialised since 1936 met resistance within 0–12 years" contradicts its own table: recomputed lag −2 to +8 yr, with four classes resistant before launch.
59. T classic-mistakes item 1 + F `…-resistance-lag` commonMistakes — the at-or-before-launch list omits tetracyclines (1952 commercialised / 1950 resistance), glycopeptides (1958/1958) and 3rd-gen cephalosporins (1987/1987), and mixes year orders against the table's own column order.
60. T vancomycin block — "X = H or Cl controlling chlorination" is not on p-69 (legend: "X: Unknown function").

**AH**
61. E `…-examples-1` commonMistakes[0] — μ = 1/g over-predicts by ~**460×** (not 4) at 10 h ((e/2)^20 = 463).
62. F `…-batch-growth-kinetics` commonMistakes[0] + P `…-practice-2` note — 44 % is the **rate** error (1/g vs 0.693/g); per doubling e = 2.72 instead of 2 → 36 % too many cells per doubling.
63. F `…-batch-growth-kinetics` variables Y_{P/X} — biomass is produced, not consumed. (See M6.)
64. P `…-practice-3` solutionSteps[0] — s-03 p-18 arrows: 1 runs mouse → syringe-inoculated rodent, 2 mouse → plate; do not assert "1→2→3→4: isolate → inoculate → re-isolate → reproduce".
65. T biocontrol paragraph + P `…-practice-1` answer (c) — the 85–90 % / 60 % / 0 % efficacy figures are absent from s-03/s-04 (they are p-61, s-11); drop or attribute them.
66. T figure caption + list item 4 — the left red ellipse also covers "Optimize and upscale" and "Purify"; the two ellipses are not the same region.
67. Rounding: F `…-batch-growth-kinetics` step 3 e^(1.386 × 6) = 4089 (not 4092); E `…-examples-2` step 1 ln 500/ln 2 = 8.9658 → **8.97**; 6.215/0.866 = 7.18 → use 7.17 h with μ = 0.86625.

## Checks passed

- Structure: 10/10 topics have theory + 3 formula cards + 3 worked examples + 3–4 practice/exam items (41); all 17 exam bullets and 20 quiz items are claimed (B12 and B18 deliberately shared MP/MM and EV/AR, and the evidence strings say so).
- Priorities follow exam-analysis.md counts: high GK 6 items, BF 4, AR 3, CC 3 (16 of 20); medium TX (E2, E5, E14), OM (E10, E11), EV (E12, E13, B18), MP (B10–B12), MM (B12, B13). No high-priority topic rests on a single mention, and no topic marked medium is contradicted by the counts.
- Cross-topic constants agree: μ = 0.693/g and n = t/g; log₁₀N = log₁₀N₀ + μt/2.303; F = 100 with 1 % culturable (OM, MP, AH); log₁₀-CFU kill curves with k in h⁻¹ (BF, EV, AR); Shannon/evenness and Chao1 f₁²/(2f₂) (MP card, MP/OM examples, `sim-community-diversity`); methanisation n = 8, ΔE = 0.17 V, ΔG = −131 kJ/mol CH₄ (MM redox card = `sim-methane-budget` = CC stoichiometry); CC's pH/Ca²⁺/acrylate numbers are internally consistent and match the notes.
- Interactives: `calc-batch-growth` reproduces B05's ≈1e6 inoculum and the AH card's 8.19 g yeast titre; `calc-molecular-clock` matches the TX card (5.56→5.6 Myr, 11.1 Myr one-sided, r = 1.25e−9, 1600 nt); `sim-biofilm-limits` uses t = L²/D and its default ℓ = 22 µm checks out; `sim-resistance-kill`'s odds-form selection, M = Nμ and plateau match the EV cards; `sim-community-diversity` matches the MP/OM cards; all six are attached in `topics.json` (except M5).
- Exam framing: `module.json` gets the weighting right (20 graded quiz items over the unmarked 17-bullet list), states the three traps (10⁹ target, both μ forms, E13's bet-hedging advantage), and lists as unasked the material exam-analysis also calls unasked (permafrost ¹⁴C dating, PKS/NRPS module counts, GNPS statistics, MICC void sizes).

## Coverage gaps

- No low-priority home for the four **Low** items in exam-analysis (E9 synthetic-biology definition, E1 niche ubiquity, E7's naming part, B09 methane mitigation): they are absorbed into a medium topic (AH) and a high topic (CC) without being marked there. Label them at item level.
- The four items needing exemplar answers (B10, B16, B17, B20 — own-field/propose) need model answers that accept field-specific replies; only BF's exam note (B16/B17) exists, and it could not be checked against the notes.
- B08's near-IR figure carries a fourth (H₂O) trace the caption omits — the exam pages should warn that water vapour is unlabelled/ambiguous for marking.
- E2 "name three groups" needs several defensible lists offered (bacteria, archaea, fungi, algae, protozoa, slime moulds, viruses) rather than one.
- `sim-community-diversity`'s rarefaction and Chao1 material has no card of its own; MP's Chao1 card covers the estimator but not the rarefaction curve S_obs(n).

## Not verifiable

- Whether the exercise sheet prints 10⁸ or 10⁹: the sheet PDF was not among the allowed files, and the two secondary accounts conflict (exam-analysis vs s-14 as quoted in verify-GK). M1 must be settled from the sheet.
- Slide pages outside the ten survey notes: p-12's ploidy glyph, p-48's TBR1 scale, p-56 corrosion rate, p-73's attribution conflict (Bech et al. mSystems vs the PLOS ONE DOI printed on the slide), and the unsourced claims listed in error 31 (5 × 10³⁰ bacteria, >20 terminal acceptors, 70–90 % unknown BGC chemistry).
- The per-topic part files themselves were not in the allowed read list, so file existence/structure, the wording of the "What the examiner asks" notes and figure geometry were taken from the ten verify reports rather than read directly.
- Quiz bodies (DTU Learn) and the 17-bullet source document are unavailable; B01–B20 are known only through the exercise sheet's arrowed parts.
- No images were read; SVG/figure fidelity was checked as markup only.
