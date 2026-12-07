# ai-in-biology-framing — verification

## Errors

1. `src/bio6/parts/examples-ai-in-biology-framing.json` — id `bio6-e-ai-in-biology-framing-2`, `commonMistakes[1]`: "4^150 = 10^90 is five orders of magnitude too small". Wrong by two orders of that. 4^150 = 2.04e90 (fine), but the ratio is 20^150/4^150 = 5^150 = 10^104.85 ≈ 7e104, i.e. the DNA alphabet gives a space ~105 orders of magnitude too small. Correct statement: "4^150 ≈ 2e90, ~105 orders of magnitude smaller than 20^150 ≈ 1.4e195 (ratio 5^150 ≈ 7e104)".

2. `src/bio6/parts/examples-ai-in-biology-framing.json` — id `bio6-e-ai-in-biology-framing-1`, `commonMistakes[0]`: "Using log10 4 = 0.60 … the answer comes out 100× too small". The factor is log2 4 / log10 4 = 2/0.602 = 3.32, so the error is 3.3× too small, not 100× (725 MB → 218 MB per haploid copy). The same 100× claim is repeated in `src/bio6/parts/practice-ai-in-biology-framing.json` — id `bio6-q-ai-in-biology-framing-1`, `note` ("log10 4 = 0.602 decimal digits, which would make the answer 100× too small"); correct factor there is 3.32× (9.2e6 bits → 2.77e6 bits).

3. `src/bio6/parts/examples-ai-in-biology-framing.json` — id `bio6-e-ai-in-biology-framing-3`, `concepts[1]` "Entropy per base must lie between 1 and 2 bits for a 4-letter alphabet" and `verification[0]` "must sit close to the 1-bit limit of a two-symbol alphabet": false as stated. For a 4-symbol alphabet the bound is 0 ≤ H ≤ log2 4 = 2 bits; H ≥ 1 bit holds only if no single base exceeds 50 % (true for 40/40/10/10, false in general — e.g. 90 % A gives H ≈ 0.63 bits). And 1.722 bits is far from the 1-bit limit (a pure 2-symbol alphabet gives exactly 1.000 bit).

4. `src/bio6/parts/examples-ai-in-biology-framing.json` — id `bio6-e-ai-in-biology-framing-3`, step 2: "0.8 × 1.322 + 0.2 × 3.322 = 1.0575 + 0.6644". 0.8 × 1.322 = 1.0576 (1.0575 only comes from the unrounded 1.32193). Printed sum should be 1.0576 + 0.6644 = 1.722; the final H is unaffected.

5. Coverage/consistency: there is no formula card for Shannon entropy, although two items depend on it. `examples` id `bio6-e-ai-in-biology-framing-3` and `practice` id `bio6-q-ai-in-biology-framing-2` both need H = −Σ p log2 p, yet their `formulaIds` point to `bio6-f-ai-in-biology-framing-genome-information`, which contains only the uniform case I = L log2|Σ|; the theory's equation block also gives only the uniform formula. Add an entropy card (and one theory line) or these two items are unanswerable from the formula cards.

6. `src/bio6/parts/theory-ai-in-biology-framing.json` — "Four classic errors" note, item 2: "the module's polls argue the real obstacle is integrating heterogeneous multi-scale data types, not dataset size". The notes do not support attributing this to the polls: s-01 records p-003…p-006 as the two Vevox question slides plus a "Results slide" state, and states explicitly that no aggregate answers, vote counts or result charts appear in the extracted text. The supportable source is p-009's pull-quote ("Biology generates more data than YouTube—every second. But most of it is still a mystery."), not the polls.

7. `src/bio6/parts/formulas-ai-in-biology-framing.json` — id `bio6-f-ai-in-biology-framing-sequence-space`, `assumptions[3]`: "Alphabet fixed and equiprobable; natural frequencies bias real sequences". Equiprobability is not an assumption of N = n^L: the count needs fixed L, n symbols and independent positions only; frequencies matter only for the information (entropy) reading. Correct assumption: "Fixed length L; each position independently takes any of the n symbols; frequencies do not affect the count (they affect entropy/information)".

## Checks passed

- Information content: log2 4 = 2 bits/base. Human haploid 3e9 bases → 6e9 bits → 7.5e8 bytes = 750 MB; diploid 1.5e9 bytes = 1.5 GB (theory equation, formula card 1, its worked example, practice Q3).
- Cattle example: 2.9e9 × 2 = 5.8e9 bits; /8 = 7.25e8 bytes = 725 MB; diploid 1.45e9 bytes = 1.45 GB; 2000 × 1.45e9 = 2.9e12 bytes = 2.9 TB; coding 0.02 × 2.9e9 = 5.8e7 bases → 1.16e8 bits (= 2.00 % of 5.8e9); 2.9e12/1.0995e12 = 2.64 TiB.
- Entropy example (P. falciparum): H = 0.8(1.32193) + 0.2(3.32193) = 1.72193 bits/base; I = 3.96e7 bits; 4.95e6 bytes = 4.95 MB; fixed 2-bit = 5.75e6 bytes; saving (5.75−4.95)/5.75 = 13.91 %; 500 × 4.95e6 = 2.48e9 bytes = 2.48 GB; KL cross-check D = 2[0.4 log2 1.6 + 0.1 log2 0.4] = 0.278 → H = 1.722; decimal route 0.5184/0.30103 = 1.722.
- Sequence-space example: budget 1e4 × 365 × 10 = 3.65e7; log10(3.65e7) = 7.562; 7.562/1.301 = 5.81 → L_max = 5 (20^5 = 3.2e6 fits; 20^6 = 6.4e7 > 3.65e7 fails); 20^150 = 10^195.15 = 1.41e195 (= 2^150·10^150 = 1.427e195 ✓); ratio to 10^80 atoms = 1.4e115; screening 1.4e191 days = 3.84e188 years; 20^6 needs 6400 days ≈ 17.5 yr > 10 yr.
- Formula card 2 example: 20^100 = 1.266e130 ≈ 1.3e130; ratio 1.3e50; 1e6 × 3.65e4 = 3.65e10 experiments.
- Practice Q1 (E. coli): 9.2e6 bits; 1.15e6 bytes = 1.15 MB; coding 4.14e6 bases / 8.28e6 bits (90 % of 9.2e6 ✓); 5000 × 1.15e6 = 5.75e9 bytes = 5.75 GB.
- Practice Q2 (M. tuberculosis): log2 0.325 = −1.6215, log2 0.175 = −2.5146; H = 1.9341 bits/base; 8.510e6 bits = 1.064e6 bytes = 1.064 MB; fixed code 8.8e6 bits = 1.10e6 bytes = 1.10 MB; saving (1.100−1.064)/1.100 = 3.27 % ≈ 3.3 %; 1200 × 1.064e6 = 1.2765e9 bytes = 1.28 GB.
- Practice Q3: 0.02 × 6e9 = 1.2e8 coding bits; 1 embedding → 7 heads → 7 validations matches p-047.
- Practice Q4 (140-mer): 140 × 1.30103 = 182.144 → 1.39e182 sequences; /1e80 = 1.39e102; /2e5 per day = 6.95e176 days = 1.90e174 years = 1.4e164 × the 1.38e10-year age of the universe; one day = 1.4e-177 of the space; space/budget = 7e176.
- Theory details: 20^100 ≈ 1.3e130 > 1e80 atoms; 2 % of 6e9 = 1.2e8 bits; all correct.
- Units: 1 byte = 8 bits throughout; decimal MB/GB/TB (10^6/10^9/10^12) used consistently in theory, cards, examples and questions; bytes→MB/GB/TB conversions all correct; TiB conversion correct.
- Against slides: quote (p-002), meme caption and "3-billion character codebase" (p-007), 13 years / thousands overnight (p-011), Vevox session 118-309-615 and two opening polls (p-003…p-006), 3 capabilities with the slide's own wording (p-046), 4 domains with their bullet lists (p-046), 7 PROTEIN tasks with only Function/Structure in red bold (p-047), 5 reasons biology is hard for AI (p-044), 2 learning objectives (p-008) — all supported.
- Consistency: symbols L, |Σ|, I, S, n, N and the formula I = L log2|Σ| are identical across theory, cards, examples and questions; no contradictory numbers between overlapping items.

## Not verifiable

- CASP / "AlphaFold2 at ≈87 GDT" / RFdiffusion / 2024 Nobel Prize in Chemistry (theory, last details block): the survey files provided (s-01, s-02, s-08) cover only p-001–p-012 and p-043–p-048, so the protein-structure slides are not among them. Note that the published AlphaFold2 CASP14 average GDT_TS is ≈92, so ≈87 is not the headline figure and cannot be confirmed here.
- Species statistics used as problem givens are not from the slides: B. taurus genome length (2.9e9 bases claimed; published assemblies ≈2.5e9), E. coli K-12 protein-coding fraction (question stipulates 90 %; published K-12 coding sequence ≈87 %), P. falciparum base split (real 3D7 ≈ A 24 %/T 26 %/C 10 %/G 10 %; the 40/40/10/10 split is a simplification, though the 80 % AT total is right). Arithmetic in each example is internally correct; only the biological givens are approximations.
- The audience polls' actual responses: the results state is empty on the slides, so any claim about what the room answered is unverifiable (see Error 6).
- External constants (≈1e80 atoms in the observable universe, ≈1.38e10-year age of the universe) are used consistently across files; not slide-derived but standard.
- Interpretive claims not printed on slides (one model serves all seven tasks; "embeddings, VAEs, transformers and AlphaFold are all the same move"; "the instrument did not change — the loop did") cannot be checked against the source, only judged plausible.
