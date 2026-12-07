# omics-and-big-data — verification

## Errors

1. `src/bio6/parts/formulas-omics-and-big-data.json` — `bio6-f-omics-and-big-data-shannon-entropy`, `commonMistakes[0]`: "Using log10: the uniform genome then gives **0.301** digits/base". Wrong by a factor of two. With base-10 logs H = −4(0.25·log10 0.25) = log10 4 = **0.602 digits/base**; 0.301 = log10 2, the value for a two-letter alphabet. (Same entry also calls 2 bits/base "the slide's": no slide prints it — s-02 p-007/p-010 print only "3 billion characters"; log2 4 = 2 is the module's own derivation, as the theory equation shows.)

2. `src/bio6/parts/formulas-omics-and-big-data.json` — `bio6-f-omics-and-big-data-multiomics-factorisation`, `workedExample.steps[3]`: "p(protein = high) = (432 + 108)/1000 = 0.60". 432 + 108 = 540, so that quotient is **0.54**, not 0.60; and 432 + 108 counts high-protein **and** high-metabolite patients, not high-protein patients. Correct: p(protein = high) = (480 + 120)/1000 = 0.60 (480 variant-A + 120 variant-B high-protein), and p(protein high ∧ metabolite high) = (432 + 108)/1000 = 0.54. The following clause "0.54/0.60 = 0.90" is right only after 0.54 is relabelled as the joint; as printed the line contradicts itself.

3. `src/bio6/parts/theory-omics-and-big-data.json` — "Key takeaway" note: "Big-data biology is a heterogeneity and multimodality problem, **not a volume problem**". Overstates the slide. The poll (s-04 p-020) asks why biology is big data "**not only because of** dataset size, **but because**" heterogeneity — option B; p-021 shows B longest, A/C/D slivers. Volume is not excluded, it is insufficient; and the module's own divider (s-02 p-009) asserts volume ("more data than YouTube—every second"). Correct statement: "not *only* because of dataset size" / "volume alone is not the reason" (practice-4 answer already words it that way).

4. `src/bio6/parts/theory-omics-and-big-data.json` — multiomics paragraph: "The mechanism is the generative cascade — sequence **fixes** transcript, transcript **fixes** protein, protein **fixes** metabolite". Deterministic wording; the same module's poll 3 says biology is "governed by stochastic interactions across many coupled spatial and temporal scales" (s-04 p-024 / s-05 p-025). The chain-rule factorisation is exact, but the causal/conditional-independence reading is a modelling prior over stochastic layers (the formula card lists it as an assumption yet repeats "fixes"). Use "conditions/biases", not "fixes".

5. `src/bio6/parts/theory-omics-and-big-data.json` — list titled "The omics families (slide: 'What data does Biology produce?')": "Genomics — the DNA sequence: 3 billion letters". The survey notes record **no numbers** on that slide (s-02 p-010: "no numbers or scale on the diagram", "printed values: none"). The 3-billion figure comes from p-007 ("3-billion character codebase") and s-18 p-104 ("Genome = 3 billion letters of code"). The number is right; the attribution to the omics-families slide is unsupported.

6. `src/bio6/parts/theory-omics-and-big-data.json` — `figure` block: the inline SVG redraws the three bottom panels of slide p-015 as rounded `<rect>` boxes, while s-03 p-015 describes "three **circular-cropped** panels". Cosmetic only, but the redraw does not match the slide.

## Checks passed

- Shannon card (a): H = −4(0.25·log2 0.25) = 2.0000 bits/base; I = 3e9·2 = 6.0e9 bits = 7.5e8 bytes = 750 MB (1 MB = 1e6 B). (b): H(0.30/0.30/0.20/0.20) = 1.04218 + 0.92877 = 1.97095 ≈ 1.971 bits/base; I = 5.913e9 bits = 7.391e8 B = 739 MB; deficit 0.029 bits/base·3e9 = 8.7e7 bits = 10.9 MB ≈ the 11 MB claimed.
- SE card: 2.0/√25 = 0.40 nM; n = 4·25 = 100 → 2.0/10 = 0.20 nM; σ = 0.20·5 = 1.0 nM; 10× n → 0.32×, σ/10 → 0.1×. All confirmed.
- Multiomics card: 1000·0.6·0.8 = 480; ·0.9 = 432; variant-B branch 1000·0.4·0.3·0.9 = 108; 432/1000 = 43.2%. Confirmed (see Error 2 for the one mis-labelled quantity).
- Example 1: pooled A/T = 0.26, C/G = 0.24, GC 48%; H_pool = 1.01058 + 0.98827 = 1.99885 bits/base; N = 4.5e6·150 = 6.75e8 bases; I = 1.34922e9 bits = 1.68653e8 B = 168.7 MB; H_P = 1.94268, H_Q = 1.97095 (pool > Q > P as stated); ceiling 2 bits/base → 1.35e9 bits = 168.75 MB; averaged-species value 1.9615 ≠ 1.9989.
- Example 2: SE = 6/3 = 2 nM; n = (6/1)² = 36; σ=3 → 3/3 = 1 nM; 1/√4 = 1/√2 = 0.5 both ways; 1/√10 = 0.316; CV 15% → 5% at n = 9 (= 2 nM of 40 nM); target 2.5% CV → (15/2.5)² = 36.
- Example 3: n(D,G+,P+) = 240, n(¬D,G+,P+) = 95, total 335, posterior 240/335 = 0.7164; p(D|G+) = 600/2500 = 0.240; p(D|P+) = 400/1350 = 0.296; LRs 6, 8, joint 48 = 6·8; p(G+,P+) = 0.01675 vs marginals 0.125·0.0675 = 0.00844 (169 vs 335 patients); prior odds 0.0526·48 = 2.526 → 0.7164; Bayes check 0.012/0.01675 = 0.7164.
- Practice 1: H = 1.0000 + 0.53010 + 0.41054 = 1.9406 bits/base; I = 4.6e6·1.9406 = 8.9268e6 bits = 1.1159e6 B = 1.12 MB; fixed code 9.2e6 bits = 1.15 MB; ΔI = 2.73e5 bits = 34.1 kB = 2.97% of 2N; redundancy (2 − 1.9406)/2 = 2.97%.
- Practice 2: SE = 24/4 = 6.0; n = (24/1.5)² = 16² = 256; σ=3 → 3/4 = 0.75; 1/√16 = 0.25 and 3/24 = 0.125; matching n = (24/0.75)² = 32² = 1024.
- Practice 3: 2400·0.4·0.7·0.6 = 403.2 ≈ 403; p(M+|V) = 0.42 + 0.045 = 0.465; p(M+|¬V) = 0.12 + 0.12 = 0.24; LR = 1.9375 ≈ 1.94; p(M+) = 0.186 + 0.144 = 0.33; p(V|M+) = 0.186/0.33 = 0.564; marginals 0.132 (317 patients) vs true joint 0.186 (446 patients). All confirmed.
- Practice 4: 0.02·3e9 = 6e7 coding letters; 3e9 − 6e7 = 2.94e9 non-coding = 98%.
- Units: SE carries the measured unit everywhere (nM, µmol/L); bits→bytes always ÷8; MB = 1e6 bytes used consistently in theory, formulas, examples, practice; probabilities and counts dimensionless.
- Against the notes: MoleculeNet table (17 rows) matches s-03 p-016 line by line (QM7 1/7,100 … ClinTox 2/1,478); Ancestry 64/21/8/7 = 100%, legend only, as captioned; SARS-CoV-2 call-outs 2021-12-31, 2022-05-05, 2022-05-15 (×2), tip labels Alpha/Beta/Gamma/Delta/Omicron, Nature Microbiology March 2021, Vol. 6, pp. 409–419, doi 10.1038/s41564-021-00996-0; poll answers B, B, A with the quoted option texts; 12 entity classes, ~18 verbs, 'Is a' self-loops on six classes, 5 modules / 5 point clouds; 3 billion letters and ~2% coding (s-18 p-104); AlphaGenome 28 January 2026 (s-18 p-105).

## Not verifiable

- Poll vote shares: every percentage renders as `##.##%` / `###%` (s-04 p-021, p-023; s-05 p-025), so no percentage can be quoted or checked; the files correctly refuse to quote them.
- Node counts (~8 input / ~8 hidden / 3 output) and the VAE's ~8 circles / ~10 hexagons are visual estimates per s-03 p-016, not printed values; the spike's "~20" residue codes are partly illegible per s-03 p-013.
- Slide images were not read (per instructions), so the redrawn figure's panel shapes and the slide's own pie colours are checkable only against the survey descriptions, not the artwork.
- Whether "3 billion" is haploid or diploid is not stated on the slides; the material uses 3e9 consistently and the theory/formula card label it haploid, which I did not verify externally.
