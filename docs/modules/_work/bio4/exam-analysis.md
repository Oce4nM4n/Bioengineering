# BIO4 — exam analysis

## Exam-question list

Source `.work/txt/BIO4_exam_questions.txt` (44 lines, 21.9.2026). No numbers, points, kinds or solutions are printed; the file warns the real questions "are not going to be the same, word for word". Labels Q1–Q24 are print order: Q1 = the applied item (lines 13–14), Q2–Q24 = the 23 `qualitative` bullets (lines 18–44; 23 bullets verified by grep). Kinds and tags are my classification.

| id | kind | asks | concepts |
|---|---|---|---|
| Q1 | calculation | "work with the genetic code to determine the effects of changes in nucleotide sequence on protein sequence and properties" | genetic code, codon→AA, mutation classes |
| Q2 | conceptual | "How can sequence (protein, RNA) alignments be used to construct phylogenetic trees?" | alignment, distance tree, molecular clock, rRNA |
| Q3 | conceptual | "What is the evidence that all life on earth descends from a common ancestor, LUCA?" | LUCA, tree of life, homology, endosymbiosis |
| Q4 | conceptual | "What are the conditions for evolution in biology?" | variation, inheritance, selection |
| Q5 | conceptual | "What is an allele? What is the gene pool?" | allele, gene pool, diploid population |
| Q6 | conceptual | "How can genetic diversity in a population of organisms be increased?" | mutation, recombination, HGT, duplication |
| Q7 | conceptual | "What are examples of mutagens?" | chemical/radiation/biological mutagens, DNA repair |
| Q8 | conceptual | "How can mutations lead to changes in gene expression?" | promoter/regulatory mutations, transcription factors |
| Q9 | conceptual | "Why can gene duplication be useful for evolution?" | duplication, pseudogenes, gene families |
| Q10 | conceptual | "What is horizontal gene transfer?" | HGT, recombination, transposons, endosymbiosis |
| Q11 | conceptual | "What is a genome-wide association study?" | GWAS, SNP, Manhattan plot, missing heritability |
| Q12 | conceptual | "What is adaptive laboratory evolution and what is it useful for?" | ALE, directed evolution, fitness landscape, LTEE |
| Q13 | conceptual | "What is convergent evolution?" | convergence, analogy, independent solutions |
| Q14 | conceptual | "How do viruses require extensions of the central dogma of molecular biology?" | reverse transcriptase, RdRp, Baltimore, genome economy |
| Q15 | conceptual | "What is the difference between the lytic and lysogenic cycles of viruses?" | lytic, lysogenic, prophage |
| Q16 | conceptual | "What characterizes a retrovirus?" | retrovirus, HIV cycle, provirus |
| Q17 | conceptual | "How have humans shaped the biomass distribution on earth since their appearance?" | biomass Gt C, humans/livestock, sixth mass extinction |
| Q18 | conceptual | "What is a gene drive and what can it be used for?" | cut-and-repair, >50 % transmission, Anopheles |
| Q19 | conceptual | "What is biodiversity leakage?" | leakage, trade offset, restoration |
| Q20 | discussion | "What is the ecological justification for the de-extinction of the tasmanian tiger and the mammuth [sic]?" | de-extinction, ecosystem processes, surrogate carriers |
| Q21 | discussion | "Why is it NOT possible to re-create an extinct animal simply based on its DNA? What are strategies to overcome these problems?" | ancient DNA, cloning, editing, surrogates |
| Q22 | conceptual | "What is a problem resulting from too much nitrogen being introduced into the biosphere through human industrial fertilizer production?" | N cycle, Haber–Bosch, eutrophication |
| Q23 | conceptual | "What is the problem resulting from methane production in agriculture?" | CH₄ budget, lifetime, warming |
| Q24 | conceptual | "What is the difference between genetic engineering and breeding?" | genetic engineering, selective breeding |

Word counts in the list: "gene" ×9, "evolution" ×4 (Q4, Q9, Q12, Q13), "virus" ×3, "protein" ×2; "genetic code", "mutation", "tree", "alignment", "retrovirus", "biomass", "nitrogen", "methane", "gene drive", "DNA" ×1 each.

## Exercise sheet

**There is no BIO4 exercise sheet.** The workspace has `Exercises_BIO1/2/3/5_Autumn2026` (pdf + txt) but no BIO4 file, and no BIO4 exercise page in the slide notes; the exam list nevertheless says its applied concepts "are covered in the exercises" (lines 9–10). **0 numbered exercise items exist**; worked examples must be derived from the exam list's stated skills plus the lecture material.

Nearest substitutes — 7 unnumbered, answer-less slide prompts (digest-2):

| id | prompt | concepts | compute or recall |
|---|---|---|---|
| E1 | "Do you think Gain of Function Research on pathogenic viruses is justified?" (4 options; s-09 p-51/52) | risk/benefit, viral pathogenesis | recall/argue |
| E2 | "How much should we therefore worry about the ongoing anthropogenic mass extinction? … cost of the loss of biodiversity" (s-12 p-70) | extinction rates, biodiversity value | argue |
| E3 | "How many more of such useful things are out there, that we may destroy before ever finding them…?" (s-12 p-71) | biodiversity services, drug discovery | argue |
| E4 | "What is your view on biodiversity?" (5 options; s-13 p-74/75) | biodiversity value | opinion |
| E5 | de-extinction slide, 3 printed questions: habitats/roles; conflicts with humans; "behaviour, microbiome recoverable 'from scratch'?" (s-13 p-76) | de-extinction ecology | discuss |
| E6 | "De-extinction, gene drives, artificial embryos, genetic engineering of crops - do we want and need these bioengineering technologies?" (s-14 p-84) | governance, gene drive, GE | discuss |
| E7 | "…biotechnology as presented to you in the last 4 weeks is a net positive or net negative for humanity?" (3 options; s-15 p-85/86) | governance | opinion |

## Concept frequency

Counts = exam-list questions only (exercise items = 0; E1–E7 are slide prompts, not sheet items).

| concept | # | evidence |
|---|---|---|
| mutation / nucleotide change | 4 | Q1, Q6, Q7, Q8 |
| recombination & crossing over | 2 | Q6, Q10 |
| horizontal gene transfer | 2 | Q6, Q10 |
| gene duplication & pseudogenes (21 000 / 19 000) | 2 | Q6, Q9 |
| central dogma extensions (RT, RdRp) | 2 | Q14, Q16 |
| de-extinction as ecological engineering | 2 | Q20, Q21 |
| ecosystem processes & surrogate carriers | 2 | Q20, Q21 |
| genetic code, codon→amino acid | 1 | Q1 |
| mutation→protein effect (silent/missense/nonsense/frameshift) | 1 | Q1 |
| alignment, Needleman–Wunsch (match +1, mismatch −1, gap −1) | 1 | Q2 |
| distance tree from alignment | 1 | Q2 |
| molecular clock (fibrinopeptide 1.8, Hb 3.4, cyt c 20.0 MY) | 1 | Q2 |
| rRNA conserved vs variable | 1 | Q2 |
| LUCA 4.2 Gyr, tree of life, homology | 1 | Q3 |
| conditions for evolution (variation, inheritance, selection) | 1 | Q4 |
| allele, gene pool, diploid (X1/X2/X3) | 1 | Q5 |
| mutagens: chemical, radiation (<280 nm UV), biological | 1 | Q7 |
| DNA repair: proofreading, MMR, excision | 1 | Q7 |
| mutations→gene expression (promoters, TFs) | 1 | Q8 |
| gene-family divergence (globin) | 1 | Q9 |
| GWAS: SNP, Manhattan plot, p=10⁻⁴ | 1 | Q11 |
| missing heritability (height 180 genes / 10 %) | 1 | Q11 |
| ALE, directed evolution, ΔG_f −3/−4 kcal/mol | 1 | Q12 |
| Lenski LTEE (12 pops, 1 %/day), Dallinger 15→70 °C | 1 | Q12 |
| convergent evolution | 1 | Q13 |
| Baltimore I–VII, viral genome economy | 1 | Q14 |
| lytic vs lysogenic cycle | 1 | Q15 |
| retrovirus, HIV cycle, provirus | 1 | Q16 |
| Earth biomass 450/70/12/7/4/2/0.2 Gt C | 1 | Q17 |
| sixth mass extinction, background 2 species/(1 Myr·yr) | 1 | Q17 |
| gene drive 50 %→>50 %, cut-and-repair | 1 | Q18 |
| biodiversity leakage +0.10/−0.02/−0.03 | 1 | Q19 |
| nitrogen cycle, Haber–Bosch, eutrophication | 1 | Q22 |
| methane 592/571 TgCH₄, 9±2 yr, 23 % | 1 | Q23 |
| genetic engineering vs selective breeding | 1 | Q24 |
| artificial selection (maize 10 000 yr, 6 Brassica crops) | 1 | Q24 |

## Skills demanded

Overlaps allowed (one question can demand several skills).

| skill | # | questions |
|---|---|---|
| calculate (apply genetic code → protein) | 1 | Q1 |
| derive (reconstruct a method / inference chain) | 3 | Q2, Q11, Q14 |
| interpret a graph or quantitative dataset | 5 | Q11, Q17, Q18, Q22, Q23 |
| explain a mechanism | 17 | Q4, Q6, Q8, Q9, Q10, Q12, Q13, Q14, Q15, Q16, Q18, Q19, Q20, Q21, Q22, Q23, Q24 |
| compare two systems | 3 | Q13 (convergent lineages), Q15 (lytic/lysogenic), Q24 (GE/breeding) |
| estimate an order of magnitude | 0 | none |
| pure recall / definition only | 3 | Q3, Q5, Q7 |

Take-away: exactly one question (Q1) is computational; 23 of 24 are declared "qualitatively" by the exam board, so a website over-weighted on calculation would mis-prioritise.

## Gaps and cautions

1. **No BIO4 exercise sheet** (BIO1/2/3/5 exercise files exist, BIO4's does not) although the exam list says the applied concepts "are covered in the exercises" — worked examples must be authored.
2. **No codon table in the slides** — only six worked cases (DNA pos 12, 14, 1, 18, insertion between bases 6–7); Q1 is not answerable from the slides alone, so a codon table must be supplied on the website.
3. **No points or mark split** in the list, so question weight is unknown; the file calls itself "an orientation".
4. **Ambiguous wording**: Q4 "conditions for evolution" fits both Darwin's three pillars (variation/inheritance/selection) and the Luria–Delbrück random-vs-adaptive test; Q21 wants open-ended "strategies" with no marking scheme; Q23 asks for "a problem" from agricultural CH₄ although the slides frame CH₄ as a mitigation lever (9±2 yr).
5. **All 24 concepts are covered in the slides** (checked against digest-1/2), but two are thin: Q24 "genetic engineering" rests on one Feb-2024 EU news clipping (no mechanism slides), and Q17 "since their appearance" on a static Bar-On 2018 snapshot, not a time series.
6. **Under-specified numbers**: nitrogen flux totals 125/85/45/35/57/69 TgN are not mapped to arrows; methane units (TgCH₄/yr) unprinted; gene-drive allele-frequency bars unscaled; biomass panel letters ambiguous, stacked bar unnumbered — numeric questions here would be hard to mark.
7. **Fix before quoting**: cit⁺ at ~31,500 generations (bullets) vs ~50,000 (timeline); "145 or 16 genes" (likely 1,456); "hotspot expanses comprise 30-3% of the red areas" (verbatim, probably 30.3 %); "mammuth" is a typo in the exam list.
8. **Polls carry no answers**: readouts are "##.##%" or 0 % and the fourth GoF option is an empty slot — present them as questions asked, not data. Slides 28–29 are absent from the notes batch (s-01…s-08 cover 1–50) and notes stop at p-88 (s-15), so later content is unsourced.
9. **Exam priority 0 but real course content**: phage display, phage therapy & biofilm (s-08); Omicron escape & EC50 fold-shifts, gain-of-function policy (s-09); genetic algorithms & crossover (s-11); synthetic minimal genome, AI-designed phages (s-07/08); Luria–Delbrück randomness, antibiotic-resistance case (s-04); morphogen gradients (s-05); gene therapy & BCI (s-06); de novo multicellularity, LacZ optimum (s-10); ocean fertilization (roadmap s-11, no slide).
