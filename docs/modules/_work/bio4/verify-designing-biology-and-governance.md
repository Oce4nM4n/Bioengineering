# designing-biology-and-governance — verification

## Errors

1. **theory + practice q4 — "107 kb" JCVI-syn1.0 genome is internally impossible.**
   Files: `theory-designing-biology-and-governance.json` (block "Artificial life runs two programmes"); `practice-designing-biology-and-governance.json`, id `bio4-q-designing-biology-and-governance-4` (answer and solutionSteps: "107 kb synthetic genome").
   Wrong: 107 kb. The same sentence says the design–build–test cycle "over about half of that genome" reduced it to 531 kb — half of 107 kb is ~54 kb, and a cycle cannot grow a genome. The slide's printed "107-kb" (s-07) is a dropped digit for 1,080 kb (1.08 Mb); half of 1,080 kb = 540 kb ≈ the 531 kb reached. Correct value: **~1,080 kb (1.08 Mb)**.

2. **formulas, id `…-ga-selection-mutation`, commonMistakes[0] — false tail clause.**
   Text: "…the denominator is the sum of all fitnesses, so a poor population makes every survivor more likely to be copied." False: P(x_i)=f(x_i)/Σf is invariant under scaling every fitness by a constant (halving all fitnesses leaves every P unchanged), so a uniformly poorer population does not make any candidate more likely to be copied. Correct statement: the denominator is the population's **total** fitness; selection probability depends only on fitness *ratios*, not on the number of candidates.

3. **formulas, id `…-crossover-design-space`, variable P_any — description ≠ formula.**
   Text: "Fraction of offspring whose gene string differs from the strings of both parents" is not P_any = 1−(1−p_mut)^N. A mutated offspring can equal one parent: parents 000000 / 000001, crossover after gene 3 gives 000001; mutating its gene 6 gives 000000 = parent 1, so it carries a mutation yet does not differ from that parent. Correct statement: fraction of offspring in which **at least one gene was flipped by mutation** relative to the recombinant.

4. **theory — "the applications half of the roadmap pushes that into three moves" is not supported.**
   The roadmap slide (bio4 p-04, s-01) lists Applications as exactly two items, "(Directed) laboratory evolution" and "Genetic Algorithms". JCVI synthetic life (p-37) sits *before* the "Applications and real time observations of evolution" divider (p-38), and the AI-designed phages (p-45) are not on the roadmap slide. Correct statement: the three moves come from the application slides themselves (GA p-61/62, artificial life p-37, AI phages p-45), not from the roadmap slide.

5. **practice q4, answer (d) — Spanish-flu figure attached to the case *for*.**
   Text: "For: understanding how future pandemics arise so we can be prepared (Spanish flu, from birds, killed 50-100 million people)." On p-50 (s-09) the Spanish-flu toll is the scale of the **risk** ("Such a virus could generate a pandemic with many millions of deaths"); the justification is the better understanding of how pandemics arise. The parenthetical belongs to the "Against" case or should be dropped. The theory section gets this mapping right.

6. **practice q3, answer — duplicated word.** "149/24 = 6.21 rounds rounds up to 7 rounds". Cosmetic; values unaffected.

## Checks passed

- GA selection (formulas workedExample): total fitness 12+8+5+3 = **28**; P = 0.4286 / 0.286 / 0.179 / 0.107, sum 1.00; p_mut = 1/6 = **0.1667**; (5/6)^6 = 15625/46656 = **0.3349**; P_any = **0.6651**. Rearrangements f=P·Σf, n_mut=p_mut·N, P_i/P_j=f_i/f_j all algebraically correct.
- Design space: 2^6 = **64**. Slide Fig. 4.1 reproduced exactly — one-point after gene 4 on 001100/100111 → 001111/100100; two-point after genes 3,5 → 001110/100101; uniform → 100101/001110; all recomputed from the cut points and matching s-11. 2^500 = 3.27×10^150 = 10^150.515 (log10 2 = 0.30103).
- Example 1: total fitness **120**; P = 0.375 / 0.250 / 0.167 / 0.100 / 0.067 / 0.042; fittest/weakest = 45/5 = **9**; 600×0.375 = **225** copies; p_mut = 2/10 = **0.20**; P_any = 1−0.8^10 = **0.892626**; 600×0.892626 = 535.6 ≈ **536** (alt. 600−64.4 = 536); SD = √(600·0.375·0.625) = **11.86 ≈ 11.9**; trap 45/6 = 7.5 correct.
- Example 2: 2^12 = **4096**; 4096 < 5000 ≤ 8192 → **13** genes (log2 5000 = 12.29); P_any = 1−0.95^12 = **0.459640** (46.0 %), Poisson check 1−e^−0.6 = 0.451, 1.8 % off; offspring after gene 6 = 011011·110111 and 101001·001000 = "0 1 1 0 1 1 1 1 0 1 1 1" and "1 0 1 0 0 1 0 0 1 0 0 0" — every gene copied from a parent, 12 genes each.
- Example 3: ΔL = **560 kb = 46.7 %**; ΔG = **500 = 50.0 %**; 90/500 = **18.0 %** vs 149/475 = **31.4 %**; 1200/1000 = **1.20 kb/gene**, 640/500 = **1.28 kb/gene**, 560/500 = **1.12 kb/gene** (deleted set shorter); 3×10 = 30 genes/round, 500/30 = 16.7 → **17** rounds (16×30 = 480, +20); 17×8 = **136** genomes; 136/3.27×10^150 = **4.2×10^−149**; alt. all-8-pass 500/80 = 6.25 → 7 rounds/56 genomes; 500−90 = 410. Budget closes: 640+560 = 1200.
- Practice 1: total **100**; P = 0.40 / 0.25 / 0.20 / 0.15; 40/15 = **2.67**; p_mut = 2/8 = **0.25**; P_any = 1−0.75^8 = **0.899887 → 0.8999** (90.0 %); trap 40/4 = 10.
- Practice 2: 2^15 = **32 768**; 2^16 = 65 536 < 100 000 ≤ 2^17 = 131 072 → **17**; P_any = 1−0.98^15 = **0.2614** (26.1 %); waiting time 1/0.2614 = **3.83 offspring**; offspring = 10100110·0011001 and 01011001·1100010, i.e. "1 0 1 0 0 1 1 0 0 0 1 1 0 0 1" and "0 1 0 1 1 0 0 1 1 1 0 0 0 1 0", 8+7 = 15 genes each, all parent-copied.
- Practice 3: 2^475 = 10^142.989 = **9.75×10^142** (file says 9.8×10^142, consistent to 2 s.f.); evaluations = 9.8×10^142; generations = /25 = **3.9×10^141**; 3×8 = **24 genes/round**; 149/24 = 6.21 → **7 rounds** (6 rounds = 144 genes, leaves 5); 7×8 = **56** genomes; 56/9.8×10^142 = **5.7×10^−142**; 531/475 = **1.12 kb/gene**; 149/475 = **0.314**.
- Units: all probabilities/rates dimensionless (1); kb/gene, kb, gene counts, rounds, genomes, candidate copies all labelled; no 10^3/10^6 slippage; P_any complements (1−p)^N all dimensionless and correct.
- Slide-attributed facts confirmed in the notes: 6 binary genes and Fig. 4.1 = Sastry, Goldberg & Kendall (2014) (p-62); 2006 NASA ST5 evolved antenna, scale bar ticks 0-1-2 cm = **2 cm** (p-61); 531 kb / 475 genes / 149 unknown, Nature 2 June 2016, Science 25 May 2016 (p-37); AI phage: Nature 4 Aug 2025, Vol 643 Issue 8411, DOI 10.1038/s41586-025-09337-6, news 19 Sep 2025 with both quoted headlines (p-45); Neuralink coin-sized implant, Reuters 30 Jan 2024; SMA gene SMN1, CTV 1 Sep 2023, "Normal muscle"/"Atrophied muscle" schematic (p-36); GoF 2011/2014/2019, 50–100 million Spanish flu, voluntary moratorium, 1-year risk analysis, N.Y.C. review (p-50); Vevox 129-101-018, all readouts 0 % before voting and "##.##%" after (p-51/52, p-86); closing slide on de-extinction/gene drives/artificial embryos/crops (p-84).

## Not verifiable

- Grey/white per-cell shading of the crossover figure is illegible in the render (s-11 gap), so offspring parentage was verified arithmetically from the printed strings only, not against the slide's shading.
- Nature volume/issue: s-08 records the breadcrumb as "VOL 101 NO 4411" vs metadata "Vol 643 Issue 8411" and says one is a mis-render; the theory quotes the metadata row, so the citation cannot be confirmed.
- First word of poll 2's title is hidden behind the Vevox badge (s-15), so the theory's "How do you think that…" is a reconstruction, not a reading.
- Slides outside the supplied notes (p-07…p-30, p-38…p-44, p-49) were not consulted, so the theory's "Luria–Delbrück", "antibiotic-resistance timeline" and laboratory-evolution references could not be checked.
- Actual vote shares in poll 2 and the "4 weeks" wording are unrecoverable by design; the theory correctly refuses to quote a share.
- Whether "107 kb" was intended on the slide (s-07 prints it verbatim) cannot be confirmed from the notes; it is refuted only by the slide's own "about half → 531 kb" arithmetic.
