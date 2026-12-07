# dna-editing-tools — verification

## Errors

1. `src/bio2/parts/formulas-dna-editing-tools.json` — id `bio2-f-dna-editing-tools-crispr-guide-specificity`, commonMistakes[3]: "Counting NGG as two arbitrary bases (the lecture's 4^-22); only the first PAM base is random, so the strict count is 4^-21 = 2^-42" is wrong. In NGG the two **G** positions are the specified ones and the N is free, so the PAM contributes (1/4)^2 and the strict count is 4^-(20+2) = 4^-22 = 2^-44 = 5.68e-14 — exactly the lecture value, not 4^-21 = 2.27e-13. The bullet also contradicts the same card's equation, its `n_PAM` variable ("2 for the NGG PAM of SpCas9") and its worked example. Why: only one of the three PAM bases is unconstrained; two are constrained.

2. `src/bio2/parts/practice-dna-editing-tools.json` — id `bio2-q-dna-editing-tools-4`, part (c), and the question wording "In NGG only the first PAM base is random (p = 4^{-(n_g+1)})": same wrong premise. Correct: p = 4^-22 = 5.68e-14; N = 5.4e9 x 5.68e-14 = 3.07e-4 sites; factor over (b) = 1, not 4. The printed 2.27e-13 and 1.2e-3 are arithmetically correct for 4^-21, but 4^-21 does not describe NGG.

3. Same file/id, part (d): "n_g = 31 nt if the PAM is counted as 2 free bases and 32 nt if only 1 PAM base is free" — the second branch rests on the error in (2). NGG always specifies two positions, so only n_g = 31 is defensible. Everything else in (d) is right: p_max = 1e-10/5.4e9 = 1.85e-20; n_total >= ln(1/p_max)/ln 4 = 32.78 -> 33; 4^-33 = 1.36e-20 -> 7.3e-11 sites per genome; 4^-32 -> 2.9e-10, which fails.

4. Same file/id, answer (b): calls the 5.4 x 10^9 bp value "per haploid genome". This module's own worked example (formula card) and example 3 use 3.1 x 10^9 bp as the haploid human genome; 5.4e9 is a diploid-scale figure. The arithmetic with 5.4e9 is correct (3.07e-4 sites), but the label "haploid" is wrong; the question itself says only "human genome".

5. `src/bio2/parts/examples-dna-editing-tools.json` — id `bio2-e-dna-editing-tools-1`, step (b) and answer: "about a 15% chance of one internal BamHI site" overstates it. Expected count 600/4096 = 0.146 is right; the probability of at least one site is P(>=1) = 1-(1-1/4096)^594 = 0.135, i.e. ~13.5%, not 15%. The module itself uses the correct Poisson form in q2 (900 bp -> 0.20), so the two files disagree in method.

## Checks passed

- Restriction-site rule: 4^6 = 4096 bp per site. e1(a) 2,400,000/4096 = 585.9 -> 586 sites; e1(b) 600/4096 = 0.146 -> 0.15 site; q2(a) 1,800,000/4096 = 439.45 -> 439 sites; q2(b) 900/4096 = 0.2197 -> 0.22, and 1-e^(-900/4096) = 0.197 -> 20%; formula-card worked example 100,000/4096 = 24.4 -> 24 sites. Rearrangements n = ln(N/N_sites)/ln 4, N = N_sites x 4^n consistent.
- e1(c): 600/4^n <= 0.01 -> 4^n >= 60,000 -> n >= ln 60,000/ln 4 = 7.93 -> 8; 600/4^8 = 0.0092 <= 0.01, 600/4^7 = 0.0366 > 0.01.
- q2(c): 900/4^n <= 0.05 -> 4^n >= 18,000 -> n >= ln 18,000/ln 4 = 7.07 -> 8; 900/4^7 = 0.0549 > 0.05, 900/4^8 = 0.0137 <= 0.05.
- q2(d): 5,200 + 900 = 6,100 bp; two restored HindIII sites -> 5,200 bp backbone + 900 bp insert.
- Guide specificity: 4^-22 = 2^-44 = 1/17,592,186,044,416 = 5.68e-14 (rounds to 6e-14); 22 positions x 2 bits = 44 bits; 20-nt guide alone = 40 bits; forgetting the PAM inflates p by 4^2 = 16.
- Formula card worked example: 3 x 10^9 x 5.68e-14 = 1.70e-4 sites. e3(a) 3.1 x 10^9 x 5.68e-14 = 1.76e-4. e3(b) 4^19 = 2.749e11, 3.1e9/4^19 = 1.13e-2 sites, 1/0.0113 = 89 genomes, and the ratio check 64 x 1.76e-4 = 1.13e-2. e3(c) 18/log10 4 = 29.90 -> n_g >= 27.9 -> 28; 4^-30 = 8.67e-19 <= 1e-18, 4^-29 = 3.47e-18 > 1e-18; 2^-60 = 8.67e-19. q4(a,b) 22 positions, 4^-22 = 5.68e-14, 5.4e9 x 5.68e-14 = 3.07e-4.
- Colony funnel e2: 1e8 x 0.05 = 5e6 amp-resistant; x 0.10 = 5e5 white; 5e5/5e6 = 10%; p_white/cell = 0.005; 50/0.005 = 1e4 cells; 5e8 x 10^-3 = 5e5 cells/mL; V = 1e4/5e5 = 0.020 mL = 20 uL; back-substitution 20 uL x 5e5 x 0.005 = 50; alternative 1:5000 x 100 uL also = 1e4 cells; 20 uL = 2e-5 mL undiluted-equivalent, 5e8 x 2e-5 = 1e4. q3: 2e8 x 0.04 = 8e6; x 0.25 = 2e6 white; 0.04 x 0.25 = 0.01 -> 100 white per 1e4 cells plated; 100/0.01 = 1e4; 1e8 x 10^-3 = 1e5 cells/mL; V = 1e4/1e5 = 0.100 mL = 100 uL.
- Units: bp / (bp per site) = pure count; cells x dimensionless = colonies; (cells/mL) x mL = cells; uL<->mL conversions 0.020 mL = 20 uL, 0.100 mL = 100 uL all correct; n in bases, p and N_sites dimensionless.
- Slide attribution vs s-11/s-12/s-13, all supported: p-64/65 six operations + ~15 blocks + origami photo; p-66 flow (Vector 1 / OR / Vector 2, two "gene" boxes, "HMH gene", "In vitro"); p-67 "Lipases" heading, NTP/polymerase, helicase/Okazaki; p-68 map labels (lacI, M13, BamHI, HindIII, tetR, ori, AmpR, Pol I, "Restriction sites for insertion enzymes"), plate photo, Resistant/Blue/White; p-69 temperature shock (bacterial) / electroporation (eukaryotes), episomal vs integration "Low frequency"; p-70 array/spacers/Cas operon/pre-crRNA/crRNA+tracrRNA/HNH/RuvC/D10/D14/ATG/PAM/"Displaced strand"; p-71 C-shaped Cas9, Nuclease/Other domain, gRNA, "Off target"; p-72 2020 Nobel to Charpentier and Doudna, "democratization of genetic engineering"; p-73 applications + "1 wrong amino acid"; p-74 Casgevy and Lyfgenia, 8 Dec 2023, 12 years and older; p-75 CCR5 delta 32, 21/12/2019, 3 years, 30/12/2019, article headline; p-77 89.89%, 280138, session 167-685-738; p-63 80.88%.

## Not verifiable

- "Q17 — what is CRISPR-Cas and what is it used for" being the only exam item, and the claim that the recombinant-DNA half is slide-only: s-11..s-13 are slide transcripts only and contain no exam listing.
- The p-68 screening table cell by cell: the notes say the extracted rows are misaligned and cannot be reconstructed with confidence. The module's table is explicitly a reconstruction; the slide's own columns include a "Phagemid for helper phage" column that the reconstruction drops, so the reconstruction's exact shape cannot be confirmed against the slide.
- Slide details the notes flag as illegible, and which the module also flags: base letters on the p-64 strips, promoter/lacZ text on p-68, Cas-operon gene names and spacer/repeat counts on p-70, per-option poll counts behind the identical 89.89% on p-77.
- The "2 bits per nucleotide" framing and the genome lengths (3e9, 3.1e9, 5.4e9 bp) are not slide content, so only their arithmetic was checked, not their source.
