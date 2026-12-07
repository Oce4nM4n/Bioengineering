# omics-and-microbiomes — verification

## Errors

1. `/Users/ayushman/02-Resources/Bioengineering/Content/src/bio5/parts/formulas-omics-and-microbiomes.json` — id `bio5-f-omics-and-microbiomes-number-of-doublings`, workedExample Step 3.
   Printed: "2^29.9 is about 1.07 x 10^9 / 1.07 is about 1.0 x 10^9 cells, as required."
   2^29.9 = 10^9.0008 = **1.002 x 10^9**, i.e. 1.00 x 10^9; 1.07 x 10^9 is 2^30, not 2^29.9. The clause after the slash is also garbled.
   Correct: "2^29.9 ≈ 1.00 x 10^9 cells, as required." The card's own rearrangement note already says "2^29.9 is about 10^9", so the worked example contradicts its own card.

2. Same file, same card, workedExample Step 2.
   Printed: "29.9 x 0.333 h = 9.97 h". 29.9 x 0.333 = 9.96 h; 9.97 h only comes from the unrounded 29.897 x (20/60) = 9.966 h.
   Correct: keep g = 20/60 h unrounded, or write 29.9 x 0.3333 h = 9.97 h.

3. Same file, id `bio5-f-omics-and-microbiomes-average-gene-length`, variables block.
   `L_gene` and `L_genome` are declared unit "1" (dimensionless), but every answer in the same file is given in bp / kbp ("1111.1 bp", "1.11 kbp"), the theory equation is bp → kbp, and `/Users/ayushman/02-Resources/Bioengineering/Content/src/bio5/parts/examples-omics-and-microbiomes.json` lists units "bp (gene length)". Declared unit and answer unit must match.
   Correct: unit "bp" for `L_genome` and `L_gene` (`n_genes` stays "1"), or keep "1" and quote the numeric value only.

4. Same file, same card, assumptions[0].
   Printed: "Every gene counted is part of the genome length used, i.e. no large intergenic or repeat regions are counted as genes."
   That is true by construction and is not the assumption the formula needs. `L_genome / n_genes` is bp per gene over the *whole* genome (intergenic and repeat DNA included); it equals the mean coding-sequence length only if that DNA is negligible.
   Correct: "Either the genome is compact (negligible intergenic/repeat DNA), so bp per gene ≈ mean CDS length, or the quantity requested is bp per gene including spacers."

5. Same file, same card, commonMistakes[1].
   Printed: "Treating 5 mio bp as 5 x 10^3 bp; the result must land near 1000 bp, not near 5 bp per gene."
   The stated mistake gives 5 x 10^3 / 4500 = **1.1 bp per gene**, not ~5 bp per gene.
   Correct: "…not near 1 bp per gene."

6. `/Users/ayushman/02-Resources/Bioengineering/Content/src/bio5/parts/theory-omics-and-microbiomes.json` — figure "Fecal transplant therapy workflow".
   The four red ▲ arrows point upward while the numbered boxes run 1 (Stool) at the top → 4 (Delivery) at the bottom, so the drawn flow reads delivery → stool. The slide's infographic is an upward bottom-to-top flow (bio5 p-31), so step 1 must sit at the bottom for the arrows to agree.
   Correct: number the boxes 1→4 from the bottom up, or point the arrows downward.

7. `/Users/ayushman/02-Resources/Bioengineering/Content/src/bio5/parts/practice-omics-and-microbiomes.json` — id `bio5-q-omics-and-microbiomes-4`, solutionSteps[2].
   Printed: "L_MAGs = 2.6 x 10^9 bp ≫ 0.01 x 2.6 x 10^9 bp".
   0.01 is 1/F, a fraction of **cells**; applying it to assembled base pairs silently assumes that culturable and non-culturable organisms carry equal-size genomes and that the assembly is complete — neither is given, and 2.6 x 10^9 bp is the *assembled/binned* sequence, not the community genome total. The inequality is trivially true and demonstrates nothing about the plate.
   Correct: make the comparison in cells (direct count vs plate count of the same suspension, e.g. 1.43 x 10^8 cells/ml vs 1.43 x 10^6 CFU/ml = 100-fold), or drop the numeric inequality and keep the cell-level statement "sequencing sees the ~99 % that agar misses".

## Checks passed

Re-derived independently (route = logs/base-2, dilution arithmetic, or exact division):

- Average gene length: 5.0 x 10^6 bp / 4500 = 1111.1 bp = 1.11 kbp (card worked example, answer "about 1110 bp" consistent). Slide band: 5 x 10^6 / 5000 = 1000 bp = 1.0 kbp; 5 x 10^6 / 4000 = 1250 bp = 1.25 kbp — matches the theory equation and card Step 3.
- Example `…-1`: 4.5 x 10^6 / 3800 = 1184.2 bp; /0.60 = 7.5 x 10^6 bp; 3800/0.60 = 6333 genes; 7.5 x 10^6 / 6333 = 1184.2 bp (mean invariant under the 0.60 correction); back-substitution 3800 x 1184.2 = 4.50 x 10^6 bp; 1.18 kbp inside the 1.0–1.25 kbp band.
- Doublings: log2(10^9) = 9 x 3.3219 = 29.90 (theory equation, card, practice 3 all agree); t = 29.90 x (20/60) h = 9.97 h.
- Example `…-2`: log2(10^5) = 5 x 2.302585 / 0.693147 = 16.61 doublings; 16.61 x 35 min = 581.35 min = 9.69 h; 2.0 x 10^5 x 2^12 = 8.19 x 10^8 cells/ml; /10^9 = 0.82; x2 = 1.64 x 10^9 (one doubling short, as stated); 2^16 = 65536 < 2^16.61 < 2^17 = 131072; 581.35/35 = 16.61; 5/0.301 = 16.6.
- Example `…-3`: 143/0.10 mL = 1.43 x 10^3 CFU/ml; x10^3 = 1.43 x 10^6 CFU/ml; F = 1.43 x 10^8 / 1.43 x 10^6 = 100; 1/F = 1 %; missed = 1.43 x 10^8 − 1.43 x 10^6 = 1.416 x 10^8 ≈ 1.42 x 10^8 cells/ml; benchmark 1.43 x 10^6 x 10 mL/g = 1.43 x 10^7 CFU/g and 1.43 x 10^9 cells/g; alternative route (143/0.10) x 10 x 10^3 = 1.43 x 10^7 CFU/g.
- Card `…-plate-count-anomaly`: 1.2 x 10^10 / 1.2 x 10^8 = 100; 1 % culturable, 99 % not; the "100 % = 2x, 1000 % = 11x" conversion is right.
- Practice `…-1`: 2.7 x 10^7 / 24000 = 1125 bp = 1.13 kbp; 2.7 x 10^7 / 5 x 10^6 = 5.4; 1000 ≤ 1125 ≤ 1250 bp.
- Practice `…-2`: 192/0.50 mL = 384 CFU/ml; x10^4 = 3.84 x 10^6 CFU/ml; F = 3.84 x 10^8 / 3.84 x 10^6 = 100; 1 % culturable; missed = 3.84 x 10^8 − 3.84 x 10^6 = 3.80 x 10^8 cells/ml; 10-fold case = 3.84 x 10^7 CFU/ml.
- Practice `…-3`: vibrio 29.9 x 15 min = 448.5 min = 7.48 h; Pelagibacter 29.9 x 30 h = 897 h = 37.4 d; 897/7.48 = 120; 897 h > 48 h; the 15 min and 30 h values sit inside the slide's 10–20 min and 20–50 h ranges.
- Units: every F pairs cells/ml with CFU/ml of the same suspension (dimensionless); kbp = bp/1000; h = min/60; CFU/ml = colonies / plated volume x dilution factor; days = h/24. No 10^3 / 10^6 slip found outside error 7.
- Laws and mechanisms: n = log2(N/N0) with N = N0 2^n and g = t/n; F = N_total/N_colonies with culturable fraction 1/F; L_gene = L_genome/n_genes; N(t) = N0 e^{mu(t−t0)} with mu = 0.693/g. Each card's assumptions match what its formula needs (binary fission only, constant g in exponential phase, no loss between counts, one CFU ≈ one culturable cell, same volume/sample).
- Against the slides (batch notes s-04/s-05/s-06): 5 mio bp and 4000–5000 genes (p-30); 10 or 100 fold anomaly (p-28); "a billion cells become visible" (p-27); 10^9/ml series, 10–20 min vibrio, 20–50 h Pelagibacter (p-32); mu = 0.693/g and N(t) = N0 e^{mu(t−t0)} (p-34); Whipps 1988 quote and the ladder microflora → microbial community → microbiota → microbiome → bolded holobiome (p-24); the three human sites / five plant zones and the three colour-coded arrows (p-24); the four FMT steps, two delivery routes, five indications (p-31); omics ladder with only Metagenomics and MAGs bolded, and the "lots of technology development…" line (p-29); base calls A T C G A T C and the nanopore labels (p-30); 2.303 ln→log10 (p-34). Every number and quoted line in the theory section is supported by the notes.
- Consistency: same symbols everywhere (`L_gene`/`L_genome`/`n_genes`; `n`/`N`/`N0`/`g`/`t`; `F`/`N_total`/`N_colonies`), same overlapping numbers (29.9 doublings, 1.0–1.25 kbp band, F = 100, 1 % culturable, 10^9 cells/ml threshold) in theory, cards, examples and practice.

## Not verifiable

- Slide images were not read (page transcripts only), so figure geometry — FMT arrow direction, nanopore trace shape, human/plant arrow geometry — rests on the batch notes' descriptions.
- "Both typical of soil" (1.4 x 10^7 CFU/g, 1.4 x 10^9 cells/g): general literature ranges, not in the notes and not slide material.
- Not on the slides, standard microbiology added by the topic: "media select for a fast-growing minority", 16S rRNA as the marker gene, MAG binning criteria (coverage, tetranucleotide composition, marker genes), MAG defects (merging/splitting strains), metataxonomics being cheap, MAG ≠ cell.
- s-06 records the FMT arrows as pointing upward but does not state where step 1 sits vertically; error 6 is therefore reported on the internal inconsistency of the redrawn figure.
- The slide wording for the visibility threshold differs between pages ("a billion cells", p-27; "10^9 / ml", p-32); the files use 10^9 cells/ml consistently, which the notes cannot distinguish.
- All worked-example sample values (soil dilution, stool dilution, butyrate concentrations, 380 MAGs) are invented for teaching; no external reference exists to check them against.
