# protein-engineering — verification

## Errors

1. **examples-protein-engineering.json — `bio3-e-protein-engineering-1`, commonMistakes[0]**
   Wrong: "C(22,2) x 361 = 83,251 doubles".
   Correct: C(22,2) = 231, and 231 x 361 = **83,391**. (83,251 is not even a multiple of 361.)

2. **practice-protein-engineering.json — `bio3-q-protein-engineering-2`, note**
   Wrong: "counting ordered position pairs (16 x 24 = 600)".
   Correct: for L = 16 the ordered count is 16 x 15 = **240** (240 x 361 = 86,640). 600 = 25 x 24 is the L = 25 case from the formula card, carried over.

3. **practice-protein-engineering.json — `bio3-q-protein-engineering-4`, answer**
   Wrong: "the folded state loses a factor of about 7 x 10^8 to 1 x 10^9 in relative population".
   Correct: the loss factor is e^{16.4} = **1.4 x 10^7** to e^{20.5} = **8.2 x 10^8**. The step's own e^{-16.4} = 7.5 x 10^-8 and e^{-20.5} = 1.2 x 10^-9 are right, so the lower bound in the answer is wrong by ~50x. (Minor: the step rounds e^{-16.4} to 7.4 x 10^-8; it is 7.54 x 10^-8.)

4. **examples-protein-engineering.json — `bio3-e-protein-engineering-3`, step 6 (math) and commonMistakes[2]**
   Wrong (sign): "k_2/k_1 = e^{-Delta E_a/(RT)} => Delta E_a = RT ln(k_2/k_1)".
   The formula card defines Delta E_a as the **positive amount to remove** (Delta E_a = RT ln(k2/k1)), so with k2/k1 > 1 the relation must be k2/k1 = **e^{+Delta E_a/(RT)}**. As printed, e^{-Delta E_a/(RT)} > 1 requires Delta E_a < 0, contradicting "Delta E_a = RT ln(k2/k1) is the positive amount to remove" and the numeric use (40.2 - 8.6 = 31.6). The numbers (8.64 kJ/mol removed, 31.6 kJ/mol, 0.315 s^-1) are right; only the displayed relation is wrong.

5. **formulas-protein-engineering.json — `bio3-f-protein-engineering-arrhenius`, variables k, k_1, k_2, A**
   Unit field says "s". A rate constant and a pre-exponential factor have unit **s^-1** (the descriptions correctly say "per second, s^-1"; the unit field does not match).

6. **theory-protein-engineering.json — "Details: fully computational design" ("Before and after"), and formulas card `bio3-f-protein-engineering-arrhenius`, assumption 5**
   Unsupported by the source: "folded and denatured states differ by about two hydrogen bonds, 20-25 kJ/mol each ... (slide p-36)" and "removing two hydrogen bonds (20-25 kJ/mol each, slide p-36)".
   The survey notes for p-36 record the only quantitative content as "Nobel Laureate in Chemistry 2018" and the key point "Destabilisation is an issue and needs to be counteracted" — **no hydrogen-bond count and no 20-25 kJ/mol value appears anywhere in the notes**. The quotation is supported; the numbers must not be attributed to p-36.

7. **theory-protein-engineering.json — same "Before and after" sentence**
   Science error: "the folded and denatured states differ by about two hydrogen bonds" is wrong — folding is stabilized by many hydrogen bonds (on the order of one backbone H-bond per residue in helix/sheet), not two. A single H-bond in water is ~5-15 kJ/mol, so "20-25 kJ/mol each" needs justification.

8. **formulas-protein-engineering.json — `bio3-f-protein-engineering-library-hits` (consistency)**
   The same symbol N_min is given two meanings: the main latex defines N_min = ceil(1/p) ("one expected hit"), while the rearrangements list redefines N_min = ceil(ln(1-P_target)/ln(1-p)) (confidence-based). Example 2 and practice 3 use N_min in the second sense. Give the confidence-based size its own symbol (e.g. N_95).

## Checks passed

- Library size, L = 25, n_alt = 19 (theory equation, formula card worked example, Exercise 5c): N_single = 25 x 19 = 475; C(25,2) = 300; N_double = 300 x 361 = 108,300; N_total = 108,776; ordered-count trap 600 x 361 = 216,600; 20^25 = 3.36 x 10^32 (~3.4 x 10^32). Rearrangements L(L-1)/2 = 300 and n_alt = sqrt(N_double/C(L,2)) consistent.
- Example 1 (L = 22; 16 positions x 19, 6 positions x 5): singles 304 + 30 = 334; pair classes 120 / 96 / 15; doubles 43,320 + 9,120 + 375 = 52,815; total 53,150 (parentless 53,149); independent route [(334)^2 - 5,926]/2 = 52,815; 20^22 = 4.19 x 10^28; 10,000/52,815 = 18.9%.
- Example 2 (N = 5.0 x 10^5, 25 hits): p = 5.0 x 10^-5; N_hits = 25; P_hit = 1 - e^-25 = 1 - 1.39 x 10^-11; N_95 = ln 0.05 / ln(1-p) = 59,913.15 -> 59,914; N p = 2.996 (~3.0); cost 59,914 x 0.40 EUR = 23,966 EUR (~2.4 x 10^4); back-substitution (1-5 x 10^-5)^59,914 = exp(-2.9958) = 0.05000 -> P = 0.950; approximation route 2.99573/5 x 10^-5 = 59,914.6; 1/p = 2.0 x 10^4; 20 hits -> N = 4.0 x 10^5; 5 x 10^5 clones x 0.40 EUR = 2.0 x 10^5 EUR.
- Library-hits card worked example (N = 10^6, p = 10^-4): N_hits = 100; P_hit = 1 - e^-100 = 1 - 3.72 x 10^-44; N_min = ceil(1/p) = 10,000 (N p = 1).
- Practice 1: 18 x 19 = 342 single mutants.
- Practice 2 (L = 16): 304 singles; 120 x 361 = 43,320 doubles; total 43,625; 20^16 = 6.5536 x 10^19; 6.5536 x 10^19 / 4.3625 x 10^4 = 1.502 x 10^15 libraries; N_total/20^16 = 6.66 x 10^-16.
- Practice 3 (12 of 2.0 x 10^5): p = 6.0 x 10^-5 (= 1 in 16,667, "about 1 in 17,000"); N_hits = 60 in 10^6; P_hit = 1 - e^-60 = 1 - 8.76 x 10^-27; N_90 = ln 0.10 / ln(1-6 x 10^-5) = 38,375.3 -> 38,376; N p = 2.30.
- Arrhenius card worked example (298 K, 100-fold): RT = 8.314 x 298 = 2478 J/mol = 2.478 kJ/mol; Delta E_a = 2.478 x ln 100 = 11.4 kJ/mol; per factor e = 2.48 kJ/mol; per factor 10 = 2.478 x 2.3026 = 5.71 kJ/mol; stability penalty e^{40/2.478} = 1.0 x 10^7 to e^{50/2.478} = 5.9 x 10^8; RT = 2.08 kJ/mol at 250 K and 2.71 kJ/mol at 326 K (mistake note correct).
- Example 3 (4.0 x 10^-3 at 300 K, 4.0 x 10^-2 at 350 K, target 323 K): 1/300 - 1/350 = 4.7619 x 10^-4 K^-1; E_a = 8.314 x 2.30259 / 4.7619 x 10^-4 = 40,200 J/mol = 40.2 kJ/mol; A = 4.0 x 10^-3 x e^{16.118} = 4.0 x 10^4 s^-1; k(323) = 4.0 x 10^4 x e^-14.971 = 1.26 x 10^-2 s^-1 (independent route 4.0 x 10^-3 x e^{1.1477} = 1.26 x 10^-2); Delta E_a = 8.314 x 323 x ln 25 = 8.64 kJ/mol; E_a(variant) = 31.6 kJ/mol; k(variant) = 0.315 s^-1 (1/0.315 ~ 3 s per turnover); 40-50 kJ/mol / 2.685 = 14.9-18.6 kT, e^-14.9 = 3.4 x 10^-7 and e^-18.6 = 8.3 x 10^-9 (loss factor 2.9 x 10^6 to 1.2 x 10^8); RT ln(A/0.315) = 31.6 kJ/mol; back-substitution at 350 K returns 4.0 x 10^-2 s^-1.
- Practice 4 (2.0 x 10^-4 at 278 K, 2.0 x 10^-3 at 328 K, target 293 K): 1/278 - 1/328 = 50/91,184 = 5.4835 x 10^-4 K^-1; E_a = 8.314 x 2.302585 / 5.4835 x 10^-4 = 34,911 J/mol = 34.9 kJ/mol; k(293) = 2.0 x 10^-4 x e^{0.7733} = 4.33 x 10^-4 s^-1; Delta E_a = 8.314 x 293 x ln 30 = 8.29 kJ/mol; E_a(variant) = 26.6 kJ/mol; k(variant) = 1.30 x 10^-2 s^-1; RT = 2.436 kJ/mol; 40-50/2.436 = 16.4-20.5 kT; 8.29/2.436 = 3.4 factors of e.
- Slide fidelity against the survey notes (all confirmed): p-31 hydrolase promiscuity + green H2/CO2 capture, plastics, biofuels, stains; p-32 1 x 10^11 tons, 2 x 10^11 J, 2 x 10^10 J petroleum, renewable in one decade; p-33 "Cutinase Activity (U/g)", Tounsi et al., Science 2016, widened active site; p-35 modelling -> screening -> selection -> repeated cycles with "high-throughput screening" arrow; p-36 improvements list, "Destabilisation is an issue and needs to be counteracted", Arnold 2018, Bichet and Wilson PNAS 2000; p-37 DOI 10.1126/science.aaw6852 and the "new frontier / Bold experimental verification" quote; p-45 Sanger 1958 + 1980; p-46 the six panning steps and Winter/Arnold 2015; p-47 13 cobra / 4 mamba / 1 rinkhals, 300,000-500,000 envenomings, 7,000-30,000 deaths, <10,000 amputations; p-48 m/z.
- Consistency: 475 / 108,300 / 108,776 and the 19-alternatives rule are identical in theory, formula card and Exercise 5c; screening-vs-selection and "panning selects binders, not catalysis" are stated consistently in all four files; every file uses 298/323/293/278/328 K as absolute temperatures and pairs kJ/mol with R = 0.008314 or J/mol with R = 8.314.

## Not verifiable

- Whether slide p-36 itself prints a hydrogen-bond count or a 20-25 kJ/mol value: the survey notes record no such numbers, so the theory's attribution cannot be confirmed either way — it is only unsupported by the notes (see Errors 6-7).
- Model answers for Exercise 5a/5b: the notes print the questions only, so the theory's suggested answers (rational design vs. directed evolution; mutating His/Asp/Glu contacts and panning at pH 4) are plausible readings, not checkable against a source.
- Practice 1's "every step that contacts the target must be at pH 4" and "elution by tag selects for binding, not function" are protocol judgements, not stated in the notes.
- "A turnover of 0.3 s^-1 is normal for a washing-powder enzyme" (example 3) and "40 kJ/mol is a normal serine-hydrolase barrier" are textbook judgements outside the notes.
- The two inline SVG figures in the theory file were checked only for label content and step order against the notes (p-36 workflow, p-46 panning cycle); their visual rendering cannot be verified from text.
- Illegible slide content noted in the surveys (p-33 panel-C ticks, p-35 bar chart, p-41/44 figures) is not used numerically anywhere in these four files, so nothing numeric depends on it.
