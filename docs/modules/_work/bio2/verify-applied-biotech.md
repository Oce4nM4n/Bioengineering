# applied-biotech — verification

## Errors

1. `src/bio2/parts/examples-applied-biotech.json` — `bio2-e-applied-biotech-1`, `alternatives[0]` ("One-line logarithmic solution").
   The printed formula is wrong and does not produce the value quoted in the same sentence. `ln[3/(4096 x 2 L N_max)]/ln(61/64)` with L = 4×10⁶, N_max = 1.0×10⁻³ gives ln(9.155×10⁻¹¹)/(−0.0480092) = 481.4, i.e. n ≈ 482, not 324.60. The argument has 2L on the wrong side.
   Correct: `n-1 = ln[N_max·4096/(3·2L)]/ln(61/64) = ln(1.70667×10⁻⁷)/(−0.0480092) = 324.60` (equivalently `ln[3·2L/(4096 N_max)]/ln(64/61)`). Every other number in that example is right; only this alternative line is malformed.

2. `src/bio2/parts/practice-applied-biotech.json` — `bio2-q-applied-biotech-2`, answer and `solutionSteps[1]`.
   "280138 is the participant count and 167-685-738 the session ID" is attached to both polls. Per the survey notes (s-13, s-14, s-15), 280138 participants and ID `167-685-738` belong to the **gene-editing** poll (p-76/p-77) only. The GMO poll (p-84/p-85) carries ID `187-685-738` and prints no participant count (the top-bar item read "2800 SEPT", whose meaning is uncertain).
   Correct: state the two IDs separately — gene-editing poll: 280138 participants, ID 167-685-738; GMO poll: ID 187-685-738, participant count not printed.

3. `src/bio2/parts/practice-applied-biotech.json` — `bio2-q-applied-biotech-2`, question part (i).
   "the drawn red vote bars differ in length" is not what the notes record for the GMO results slide. s-15 (p-85) says the three red vote-count bars are "all short and of nearly equal length (no numbers printed for them)", and that the three answer bars are "equally-weighted". The visibly unequal fills belong to the **gene-editing** results slide (p-77: option 1 ≈ 90 % of the bar, option 2 ≈ half, options 3 and 4 a few percent), which part (ii) already describes correctly.
   Correct: either drop the bar-length claim for (i) (the three identical 86.00 % labels are enough) or restate it as the notes do.

4. `src/bio2/parts/theory-applied-biotech.json` — "Classic mistakes" note, first bullet.
   Same over-reach: "all three options print 86.00 % (and all four gene-editing options print 89.89 %) although the drawn bar fills are visibly unequal" applies the unequal-fill observation to the GMO poll, where s-15 records the red bars as nearly equal in length and the answer bars as equally weighted.
   Correct: "the GMO poll prints 86.00 % on all three options (its red vote-count bars are of nearly equal length) and the gene-editing poll prints 89.89 % on all four options although its bar fills are visibly unequal — identical percentage strings on every option are a Vevox rendering artefact, not vote shares."

5. `src/bio2/parts/theory-applied-biotech.json` — `quote` block, "Speaker notes, slide bio2 p-89".
   Not verbatim against s-15: the notes line reads "can often combined to produce complex outputs" (no "be"), and s-15 states this line sits **outside the slide frame** (the page's notes line), not on the slide itself. The theory silently repairs the transcription.
   Correct: quote as "…can often combined to produce complex outputs" (marking the garble) or cite it as "course notes line, p-89", not "Speaker notes, slide bio2 p-89".

## Checks passed

Re-derived every numeric claim (values recomputed independently via ln(61/64) = −0.0480092 and direct exponentiation).

- ln(61/64) = −0.0480092 ✓ (all files); 3/4096 = 7.32422×10⁻⁴ ✓; (61/64)¹⁹ = 0.40165 ✓; (61/64)²⁶ = 0.28704 ✓; (61/64)²⁹ = 0.248512 ✓; (61/64)²⁹⁹ = 5.8318×10⁻⁷ ✓; (61/64)³²⁵ = 1.6738×10⁻⁷ ✓; (61/64)³²⁶ = 1.0221×10⁻⁷ (consistency check ✓).
- P(ORF₂₀) = 7.32422×10⁻⁴ × 0.40165 = 2.9418×10⁻⁴ ✓ (practice Q1a).
- P(ORF₃₀) = 1.820×10⁻⁴ ✓ (formula card 1, formula card 2, theory equation caption).
- P(ORF₃₀₀) = 4.271×10⁻¹⁰ ✓ (formula card 2, example 1).
- N(30) in 4×10⁶ bp, two strands: 8×10⁶ × 1.820×10⁻⁴ = 1.456×10³ ≈ 1500 ✓.
- N(300) = 8×10⁶ × 4.271×10⁻¹⁰ = 3.417×10⁻³ ✓ (≈ one per 293 genomes ✓).
- N(20) in the 4800-bp plasmid: 9600 × 2.9418×10⁻⁴ = 2.82 ✓; L_gene = 3×20+3 = 63 bp ✓.
- Example 1 criterion: P ≤ 1.0×10⁻³/8×10⁶ = 1.25×10⁻¹⁰ ✓; (61/64)ⁿ⁻¹ ≤ 1.70667×10⁻⁷ ✓; ln(1.70667×10⁻⁷) = −15.5836 ✓; n−1 = 324.60 → n = 326 ✓; N(326) = 9.81×10⁻⁴ ≤ 1×10⁻³ ✓; N(325) = 1.03×10⁻³ > 1×10⁻³ ✓; (61/64)²⁶ = 0.287, 3.417×10⁻³×0.287 = 9.8×10⁻⁴ ✓; "one per 293 genomes" ✓; missing factor 2 → 312 residues ✓ (re-derived: n−1 = 310.16 → 312).
- Formula card 2 rearrangement: L = N/(2P) → 1/(2×4.271×10⁻¹⁰) = 1.17×10⁹ bp ✓ ("about 1.2 × 10⁹" ✓).
- Example 2: 14 µg/g × 300 g = 4200 µg ✓; 4200/12 = 350 µg RAE ✓; 350/700 = 50 % ✓; 700×12 = 8400 µg ✓; 8400/14 = 600 g ✓; 600/300 = 2 ✓; 8400/300 = 28 µg/g ✓; 14 µg/g = 1.4 mg/100 g ✓; unit chains µg·g⁻¹ × g = µg, µg ÷ 12 = µg RAE ✓.
- Example 3: L_A = 3(51+1) = 156 bp ✓; L_B = 3(2350+1) = 7053 bp ✓; free space 10 000−1800 = 8200 bp ✓; ⌊8200/856⌋ = 9 (9×856 = 7704 ≤ 8200 < 8560) ✓; ⌊8200/7753⌋ = 1 ✓; tagged ⌊8200/916⌋ = 8 (8×916 = 7328 fits, 9×916 = 8244 does not) ✓; tagged ⌊8200/7813⌋ = 1 ✓; 7753/8200 = 0.945 ✓; construction check 1800 + 9×856 = 9504 ≤ 10 000 ✓; leftover 8200 − 7704 = 496 ✓; "copy count 52 without the per-copy cassette" ✓ (⌊8200/156⌋ = 52); 2350/51 = 46.1 and 7053/156 = 45.2 ✓.
- Poll arithmetic: 3 × 86.00 % = 258.00 % ✓; 4 × 89.89 % = 359.56 % ✓.
- Slide-fidelity checks that pass: Table X.1 hosts/indications and the 3-per-host grouping match s-14 (incl. "NGH deficiency" printed as on the slide); "insulin … pancreas of pigs / hGH … brains of calves" verbatim; Golden rice labels and grey-white→gold→orange progression; "40%" arrow and the slide's silence on what it measures; heme/Danish flag, Perfect Day caseins+whey, AgroBrewers CRISPR hops, spider-silk jacket; the four foundations with the "Legacy technologies" brace and iGEM BioBricks; the vinblastine DOI, the out-of-order dates 12 Apr 2023 / 27 Jul 2023 / 18 Aug 2022, and the banded p-88 scheme; He Jiankui 21/12/2019 and 3 years on 30/12/2019; Casgevy/Lyfgenia 8 Dec 2023, age 12+; the PvdC/pyoverdine *Pseudomonas putida* case and the seven flow-chart stages; ex2 p-2 constants (1/64, 3/64, 29 internal codons, 90 nt = 30 aa, factor 2, 4×10⁶ bp).
- Mechanism/chemistry: ORF model (ATG + n−1 non-stop + in-frame stop), two-strand factor 2 and why the three reading frames are already covered by "start at any base position", no-ER/no-Golgi logic for *E. coli* vs yeast-type vs human-like glycans, 12:1 β-carotene:RAE ratio as used, and 3 bp/residue + stop coding length — all correct.

## Not verifiable

- Whether the printed 86.00 % / 89.89 % strings are a rendering artefact or genuine (and what the true per-option shares are): the notes record identical strings and mismatched bar fills but the underlying counts are not legible, so only "not usable as vote shares" is checkable.
- What the 40 % arrow on p-80 measures: the slide does not say, and s-14 records it as an unstated annotation (it calls it an approximate growth/yield difference in one line and unstated in another). Nothing downstream may treat it as a yield.
- The numeric inputs of examples 2 and 3 (14 µg/g β-carotene, 12:1, 700 µg RAE, 300 g/day; 10 000 bp plasmid, 1800/700 bp parts, 51 and 2350 residues, 12 N-glycosylation sites, 60 bp tag) are invented givens, not slide facts; only their internal arithmetic could be checked (and is correct).
- The garbled p-80 speaker-note band ("Turmeric: Rice than it is Clostridium.", "Mobile and apt:", the "converted to starch" clause) could not be resolved, so no theory claim rests on it.
- Whether the slide's own p-87 dates and the DOI correspond to the real Nature paper (only checked against the transcription, which the notes flag as internally out of order — reproduced faithfully).
- The claim that yeast installs yeast-type rather than human-like glycans and that *E. coli* lacks secretion machinery is standard biochemistry, not attested on the slides; it is consistent with the module's slide logic but is not sourced from these pages.
