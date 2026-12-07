# BIO4 — verification report

## Verdict

Errors found that must be fixed: 73 per-topic errors across all 10 topics, plus 15 module-level errors (exam section, `topics.json`/`module.json` priority tiers, 6 interactives). Structure is sound — every topic has theory + formula cards + examples + practice, all 24 examinable concepts map to a topic, and every calculator/sim attaches to the right topic — but several errors are wrong numbers students would be graded on.

## Errors

**mutation-and-genetic-code** (3)
- `examples-…-3(a)`: N(t) = 4.0×10⁷ − 2.89×10⁵ = 3.97×10⁷, not 3.71×10⁷ (99.28 % is right).
- `formulas-…-morphogen-threshold` step (b): only the zone between the thresholds keeps its width — blue 10.77 %→5.19 %, orange-red 65.34 %→70.92 %. Card answer sentence is wrong; theory/examples/practice are right.
- `examples-…-1(iii)`: "one base deleted between positions 14 and 15" is ambiguous — deleting G14 gives codon 5 GAC (Asp); name the A at position 15 or give both outcomes.

**sources-of-genetic-variability** (8)
- `examples-…-1(d)`: chain length 15 residues, not 14 (TAA→CAA gives Gln, 5 added residues, stop at 43–45); "adds four / 10+4=14" wrong; contradicts `practice-…-2(d)`=14.
- `formulas-…-gwas-z-test` commonMistakes[0]: Φ(|Z|) is not the p-value and does not halve it; one-sided p = Φ(−|Z|) = P/2, and halving raises height by log10 2 = 0.30.
- `examples-…-2` commonMistakes[0]: same error, plus the +0.30 belongs to Φ(−|Z|); Φ(|Z|)=0.99865 at Z=3.50 collapses the peak to ≈0.001, not 3.33.
- `theory` heritability caption: "10 % of V_G" → 10 % of V_P (slide p-35); disagrees with `practice-…-4(b)`.
- `practice-…-4(c)`: gap 0.50 cm² → 0.50 of V_P = 2.0 cm².
- `formulas-…-gwas-z-test` variables: β̂ and SE carry the trait unit (cm), not "1"; only Z is dimensionless.
- `theory` recombination: "(C) four cells, two recombinant and two parental" — one is a tangled red/blue pair, not a clean parental chromosome.
- `theory` GWAS (A): "a polymorphic base T" — only the lower haplotype's T is legible.

**darwinian-framework** (8)
- `formulas-…-fluctuation-test` step 4: "ten times even the square-law expectation" → one hundred times (10 000 vs 100).
- `examples-…-2` verification[2]: "1.3 % drop per generation" → 1.3 percentage points (0.0128), i.e. 4.3 % of its own value.
- `formulas-…-selection-change`: steps track favoured p (recessive Δp = +0.00045) but the answer reports the deleterious allele as −0.00045 without saying the tracked allele switched, and "the dominant allele is removed" reads as the population's dominant allele; reword as "the same allele, when dominant".
- `formulas-…-hardy-weinberg` step 3: 0.4011+0.4644+0.1344 = 0.9999, not "1.0000"; `practice-…-1` step 4: 0.444+0.444+0.111 = 0.999, not "1.000".
- `examples-…-3` alternatives: "two predicted variances (45, 2025 and 25 000)" — 25 000 is observed, not predicted.
- `formulas-…-fluctuation-test` variable m: "at least ten per condition" is not on the slide and contradicts `practice-…-2` (eight cultures).
- `theory` "Skip on a first pass": human selection comes two slides after the moth, after the convergence slide (s-03 p-17).
- `formulas-…-hardy-weinberg` step 4: equilibrium inferred by inspection → give the χ² test (0.014, 1 d.o.f., < 3.84).

**molecular-phylogenetics** (8)
- `formulas-…-needleman-wunsch` step 3: traceback wrong — correct path (3,4)→diag(2,3) T–T, →diag(1,2) G–G, →left(1,1) C gapped, →diag(0,0) A–A; score 2 (answer's score is right).
- Index letters swapped: `theory` caption/`formulas` variables define a_i = top, b_j = left while also i = row, j = column. With i = row, diagonal is s(a_j,b_i), up gaps b_i, left gaps a_j. `examples` and both calculators are coherent.
- `theory` slide matrix is not what its own recurrence produces: true largest cell 2 (not 3), true optimal global score 1 (not 0) — GCATGCG/G-ATACA = 4−3−1 = +1.
- `examples-…-3` and `practice-…-3`: distances inconsistent on one clock (A1/E1 node 2350 vs 1900 Myr; A1 1500 vs 1650 Myr; q3 root 4000 vs 3800/3200; Trout 2000 vs 1800) — ordering consistent, dates are not; "yes, consistent" is wrong.
- `practice-…-4(d)`: t = d/k → t = d/(2μ) per the card, or t = c/k with c = 100d.
- `theory`: "508 nm — the haemoglobin Soret band" is wrong (Soret ≈ 415–430 nm) and s-02.md prints no band name.
- `theory` LUCA cell list: "protein folding" is one of the nine boxes of the gene-cluster network figure, not a cell component.
- `theory`/`formulas`: fibrinopeptide vs cytochrome-c rates "roughly an order of magnitude" → factor ≥ 20 (>200 % at ~200 Myr vs 70 % at 1400 Myr).

**viruses** (8)
- `practice-…-2`: F = 640/40 = 16, not 15 → 6.25 % survives (not 6.7), cohort ratio 20/16 = 1.25 (not 1.33), log10 16 = 1.20 (not 1.18); log10 20 = 1.30.
- `theory` (after central-dogma figure): "every virus with an RNA genome must encode an RdRp" is false for Baltimore VI (reverse transcriptase + integrase); contradicts this file's own table and q1.
- `theory` Omicron: "more than 20 cluster in RBD/RBM" contradicts its own 14 RBD + 12 elsewhere of 26; the slide's ">20" is an overall structural claim over panels C/D, not a count of the 26.
- `formulas-…-genome-economy`: the slide has no genes/µm axis (s-07 p-42 plots genome size vs gene count); 1.03 genes/µm is derived, not read off.
- `practice-…-4` stem: 4A6 falls to ≈15–20 %, not ≈0 % (slide 51); four antibodies ≈0 %, S309 ≈100 %.
- `formulas-…-genome-economy`: unit of rho is "1" → genes per metre (m⁻¹).
- `formulas-…-virion-surface-area`: r, d in nm but A in m² with no conversion stated → add 1 nm = 10⁻⁹ m.
- `formulas-…-genome-economy` commonMistakes: "Mimivirus … higher density" needs a referent — denser than small 10³–10⁵ bp viruses (1.03 vs 0.29 genes/µm) but less dense than T4 (2.6×).

**ecosystem-engineering** (7)
- `practice-…-2` last step: "the two off-centre values are symmetric about p = 0.5" is false — 0.30 and 0.80 are 0.20/0.30 away, gains 0.1596 vs 0.1216; p(1−p) is symmetric about 0.5, so f(0.30)=f(0.70)=0.21, f(0.20)=f(0.80)=0.16.
- `practice-…-1(c)`: "crash follows fixation … after roughly day 230" — eggs fall from ≈day 200, female frequency collapses over the last third of the −60…350 axis (from ≈day 213); 230 is invented.
- `examples-…-3` alternatives: "30 of 80 alleles in generation 1 are edited" misuses the first cross's 30/80; correct: 30 carriers × 40 gametes × ½ = 600 edited gametes; 15 pairs × 40 = 600 zygotes, ¼ = 150 (the 150 is right, the derivation is not).
- `theory` Aqp3-GFP block: (a)/(b) are the egg-count row with two replicate cages, (c) is the control with the dashed "mean control" line, the Simulation curve is only in (g)/(h), (i) is the knock-in box plot.
- `theory` gene-drive caption: the drive reaches both copies by conversion of the wild-type homolog (germline cut-and-repair), not inheritance from both parents.
- `theory` Governance: the one Vevox poll (ID 129-101-018) is a five-stance biodiversity poll, not a three-option biotechnology poll.
- `theory` + `practice-…-4` mammoth process 3: reduced snow pack raises ground temperature (less insulation); the stated direction is inverted.

**biodiversity-and-mass-extinction** (10)
- `theory` biomass: realm split "the same total is 450 + 70 + 6" = 526 Gt C, not the ≈545 Gt C of the taxon split; the slide's two partitions do not reconcile.
- `theory` animal-group table: the ten rows sum to 2.389 Gt C (~19 % over the 2 Gt C sector the caption magnifies).
- `theory` background-rate caption: "every group sits above it after 1800" contradicts its own table — other vertebrates is ≈0.10 % in 1800–1900; all are above only from 1900–2014.
- `theory` Ceballos table: columns 1600–1700 / 1700–1800 / 1800–1900 are panel A readings only (panel B mammals 0.35/0.45/0.75 vs A's 0.38/0.47/0.78; birds 0.02/0.10/0.75 vs A's 0.02/0.08/0.40).
- `formulas-…-background-extinction-rate` workedExample: excess factor 20.5 mixes a 510-yr observed window with a 500-yr background window → matched windows give 20.1.
- `examples-…-1` verification[0]: "τ = 1/λ … per year" — 1/(yr⁻¹) = yr.
- `practice-…-3(a)`: 2.05 % is the panel-B cumulative for 1500–2010 = 510 yr, but the question uses 500 → with 510 yr, t₅₀ = 1.24×10⁴ yr and t½ = 1.71×10⁴ yr.
- `theory` biomass bar chart: the viruses bar (0.6 px) is ≈6× the ~0.1 px the 0.489 px/Gt C scale gives for 0.2 Gt C — not to scale.
- `examples-…-2` verification[1]: "0.7 species, an integer count" — 0.7 species expected.
- `theory` regional-curve redraw omits the slide's 0.5 kyr tick (100, 50, 10, 5, 1, 0.5, 0.1).

**laboratory-evolution** (5)
- `examples-…-3` commonMistakes[1]: subtracting gives A = −11 kcal/mol (still ≤ −10, still folded) and B = −19 (folded) → subtracting makes both look folded, A by luck, B wrongly.
- `practice-…-2` note: 30 000/6.6439 = 4 516 transfers, so 68/4516 = 1.5×10⁻², not 2.2×10⁻² (3 031 is the 20 000-generation example).
- `formulas-…-folding-free-energy-shift` + `theory`: the card ("negative destabilises") contradicts the module's own law ΔG_mut = ΔG_parent + ΔG_f where more negative = more stable; negative ΔG_f stabilises (card's own example: −11+(−3) = −14 "more stable").
- `formulas-…-mutation-accumulation-rate` commonMistakes[2]: 20 000/6.64 = 3 012, not "about 3 010" (3 010 uses d = 6.6439).
- `theory` unsupported claims: "the first controlled test of adaptation" (notes give Dalling 1880–1886), "transferring the culture throughout", "mutators … later in Ara-3 and Ara-6" (notes put Ara-6 in the same row), and "falls below the threshold" (−11 is above −12 — say "crosses to the unstable side").

**agriculture-and-planetary-cycles** (10)
- `formulas-…-methane-one-box-budget` answer (and step 4): at t = 9 the burden is 2664 + 2664e⁻¹ = 3644 TgCH₄, not 2664; 2664 is the new steady state.
- `examples-…-1` commonMistakes[1]: dropping the g→Tg factor gives 10¹²× (0.096 → 9.6×10¹⁰ TgN yr⁻¹), not 10⁹.
- `examples-…-1` commonMistakes[0]: bundles run from ≈147× (35 TgN) to ≈525× (125 TgN) of the biggest arrow, not "about 500 times" each.
- `formulas-…-methane-one-box-budget` assumptions[2]: printed ranges allow E − S anywhere from −11 to +74 TgCH₄/yr; ±10 is unsupported.
- `theory` nitrogen caption: arrow thickness is not proportional (9.4× flux range drawn as 2.6× width range); notes also render Haber-Bosch the smallest arrow, not crop-plant fixation — say "ordered by flux (widths exaggerated for legibility)".
- `practice-…-2` solutionSteps[3]: NO₃⁻ is the electron acceptor; partial anoxia leaves too little reducing power (electron donor) to reduce N₂O on to N₂.
- `theory` first vs last paragraph: the technologies map (p-82) comes after nitrogen (p-80) and methane (p-81) — "two slides earlier" and "the next slide" cannot both hold; use "one slide later".
- `examples-…-3` commonMistakes[2]: the factor is 106/16 = 6.6 (≈7), not 8; n_O₂ = 8.0×10⁶, not 5.3×10⁷ mol O₂ yr⁻¹.
- `theory` methane table: printed sources sum to 596 TgCH₄ (227+194+108+39+28), not the printed total 592 (sinks do add: 531+40 = 571); the file does not say so.
- `theory` methane "Classic errors": the anthropogenic list omits biomass and biofuel burning (28 TgCH₄) — say "the two largest anthropogenic sources".

**designing-biology-and-governance** (6)
- `theory` + `practice-…-4`: "107 kb synthetic genome" is impossible (half of it ≈ 54 kb, yet the cycle reaches 531 kb) — the slide's "107-kb" is a dropped digit for 1 080 kb (1.08 Mb); half = 540 ≈ 531. Propagated into `topics.json` (summary) and `parts/exam.json` (focus detail).
- `formulas-…-ga-selection-mutation` commonMistakes[0]: the denominator is the population's total fitness; P(x_i)=f(x_i)/Σf is invariant under scaling all fitnesses, so a poor population does not change any candidate's probability.
- `formulas-…-crossover-design-space` P_any: it is the fraction of offspring with at least one gene flipped by mutation relative to the recombinant, not "differs from the strings of both parents" (a mutant can equal one parent).
- `theory`: the roadmap slide (s-01 p-04) lists Applications as exactly two items; JCVI (p-37) is before the divider (p-38) and the AI phages (p-45) are not on it — the three moves come from the application slides.
- `practice-…-4` answer (d): the Spanish-flu toll is the scale of the risk, not part of the case for; drop the parenthetical or move it to "Against".
- `practice-…-3` answer: "149/24 = 6.21 rounds rounds up to 7 rounds" (duplicated word).

### Module-level (15)
- `parts/exam.json`: re-tiers 9 of 10 topics as "high" (2-question topics included), contradicting the module's own 5/4/1 rule and `topics.json`/`module.json`.
- `parts/exam.json` focus, designing-biology: claims "1 of 24 questions (Q24)", but Q24 ("genetic engineering vs breeding") belongs with ecosystem-engineering (whose `absorbs` list names "Artificial selection: maize and Brassica" and whose evidence names Q24); exam-analysis never assigns Q24 to designing-biology. Correct: ecosystem 4 (high), designing 0 (low).
- `parts/exam.json` focus, ecosystem-engineering: "3 of 24 questions (Q18, Q20, Q21)" yet also covers breeding vs genetic engineering — internally inconsistent, and drops the Q24 that `topics.json`/`module.json` assign there.
- `topics.json` evidence, mutation-and-genetic-code: says "3 of 24 questions" while naming Q1, Q6, Q7, Q8 (four).
- `parts/exam.json` focus, darwinian-framework: counts Q4, Q5, Q13 only, dropping Q8, which also has no home in its `absorbs` list.
- `parts/exam.json` trap "Needleman–Wunsch: read the right cell": repeats the wrong arithmetic (true optimal global score 1, true largest cell 2) and gives the wrong answer to Q2.
- `parts/exam.json` trap "Clocks run at different rates": 1.8 MY, 3.4 MY, 20.0 MY are divergence ages, not rates (module's rates: 0.05, 0.5, 0.19, 0.04 %/Myr); same mislabel in `topics.json` and in exam.json focus.
- `parts/exam.json` focus, applied-calculation questionType: lists exampleIds `-1`, `-2`, `-3` of mutation-and-genetic-code, but `-3` is the ¹⁴C-decay example and `-2` the morphogen example — only `-1` belongs.
- `parts/exam.json` questionTypes: "Explain a mechanism" (17 of 24) and "Compare two systems" point at numerical worked examples; "Definition and pure recall" points at selection numbers and morphogen widths — the type/example mapping does not match the dominant question shape.
- `parts/exam.json` repeats two wrong numbers from the topics: "107 kb" and the CH₄ "+56" growth (without the 21-vs-56 caveat the topic teaches).
- `planetary-pressure-simulator` nitrogen panel: "Natural fixation 9.0" cannot be reconstructed from the topic's own arrows (natural fixation 7.9 + 10.0 = 17.9; the module's mass cross-check sums 1.8 + 4.9 + 7.9 + 10.0 = 24.6).
- `planetary-pressure-simulator` methane observation: "5328 → 2664 TgCH₄" repeats the agriculture topic's error (at t = 9 the burden is 3644).
- `planetary-pressure-simulator` extinction panel: pairs L_obs = 2.05 % (a 510-yr panel-B value) with the 500-yr default dt → F = 20.5, reproducing the biodiversity window mismatch.
- `immune-escape-simulator` REFERENCE genomes: Influenza A 0.0136 Mb/13, Mimivirus 1.22 Mb/427 (ρ = 1.03), E. coli 4.64 Mb/4300 are not slide values and conflict with the topic's own Mimivirus example (3.2 Mb, 1000 genes, 1.01 genes/µm) and the slide's bacteria band (~600–700 genes/0.55 Mb → 10 000 genes/9–10 Mb); only T4 (0.169 Mb/150) matches.
- `gwas-and-heritability-calculator`: `beta` and `SE` are declared `unit: 'cm', display: 'mm'` — a value in cm renders as "0.18 mm".
- `interactives.md` lists gene-pool equations `q = (N_Aa + 2*N_aa)/(2*N)` and `N = (2*N_AA + N_Aa)/(2*p)` that the shipped calculator does not implement (it uses `q = 1 - p` and `N_AA = (2*N*p - N_Aa)/2`) — plan/build drift. Also: the two phylogenetics calculators are near-duplicates with two files sharing the `03-` prefix, and designing-biology has no calculator of its own (`calculatorIds: []`), its GA equations living only in the selection-search simulator.

## Checks passed

- All 10 topics have the four part types (40 files) with ≥2 formulaIds, 3 exampleIds, 3–4 examIds in `topics.json`; every calculator/sim `topicIds` matches its topic's `calculatorIds`/`simIds` exactly — no mis-attachment.
- All 24 examinable concepts map to a topic (Q1→mutation; Q2–Q3→molecular; Q4–Q5, Q13→darwinian; Q6, Q9–Q11→sources; Q7–Q8→mutation; Q12→laboratory; Q14–Q16→viruses; Q17, Q19→biodiversity; Q18, Q20–Q21, Q24→ecosystem; Q22–Q23→agriculture). Nothing examinable is missing.
- Calculator/simulator equations match their topics' formula cards (NW + clock with k in %/Myr, c = 100(1−identity), t = c/k; z-test/Bonferroni/heritability; transmission + sweep time; generations-per-transfer, mutation-accumulation, GA/crossover; standing biomass, background rate, leakage, methane budget).
- Exam lede and `module.json` both state 24 questions, Q1 the only computational item, 23 qualitative, no BIO4 exercise sheet, no mark split; questionTypes counts match exam-analysis (1+17+3+3+5+3+2 = 24), and the "explain a mechanism" range does enumerate to 17 (Q4, Q6, Q8–Q10, Q12–Q16, Q18–Q24).
- Traps present and correct: gene drive >50 %; Manhattan axis upside down (only chr15 IGF1 peak); 23 % is CH₄'s share of CO₂+CH₄+N₂O; mol/yr ≠ TgN and the six atmospheric totals not mapped onto arrows (largest flux marine denitrification 17.0, not Haber-Bosch 3.3); fertiliser ~800 % ≈ nine times not eight; viruses gene-poor with Mimivirus the exception; LTEE cit⁺ 31 500 (bullets) vs 50 000 (timeline); Q4 wants both pillars and Luria–Delbrück; Q21 is a negative question; polls carry no answers ("0 %"/"##.##%").
- The GA weights 12/8/5/3 = 28 and the selection-search simulator's P_any label ("Offspring with a mutated gene") are right. Per-topic arithmetic re-derivations passed in each `verify-<topic>.md`.

## Coverage gaps

- **Ocean fertilization has no home.** exam-analysis gaps item 9 and digest-2's module-level gap record that the "Overview part II" roadmap (s-11) lists "Ocean fertilization to fight climate change" as one of three human-engineering-of-ecosystems topics, but no slide covers it and no topic absorbs it — the only roadmap item with no home.
- **No codon table.** exam-analysis gap 2 says Q1 is not answerable from the slides and "a codon table must be supplied on the website"; `interactives.md` claims "The site ships the codon table the slides lack"; but the `mutation-effect-calculator` explicitly refuses to classify ("look the wild-type and mutant codons up in the code table"), and no codon-table file appears in `src/bio4/calculators/`, `src/bio4/sims/` or `src/bio4/parts/`. exam.json tells the student "Bring a codon table; the slides print none."
- Every other priority-0 course item (phage display/therapy/biofilm, Omicron EC50, GA/crossover, synthetic genome/AI phages, Luria–Delbrück + antibiotic resistance, morphogen gradients, gene therapy/BCI, de novo multicellularity, LacZ optimum) is absorbed by a topic; only ocean fertilization is orphaned.

## Not verifiable

- Whether a codon table exists somewhere outside `src/bio4` (the listing was confined to `src/bio4/calculators/`, `src/bio4/sims/`, `src/bio4/parts/`).
- Whether the phylogenetics slide's NW matrix is a slide typo or a misreading (the module transcribes all 42 cells faithfully) — but the module's own recurrence does not produce it, so the caption must go.
- Which arrow the nitrogen slide renders smallest; whether its widths were ever strictly proportional; the CH₄ axis unit (illegible in the render).
- The stability-threshold value on the laboratory-evolution slides (notes give only axis ticks −10 and 0) and which arithmetic the lecturer intended for the slide's "destabilizing mutation ΔG_f = −3/−4".
- Whether the biodiversity slide's two biomass partitions (526 vs 545 Gt C) and the marine 6 Gt C figure match Bar-On et al. — only the slide's printed values were available.
- Slide panels with no legend or printed labels: the gene-drive 3×3 grid's control line (the notes conflict), the Luria–Delbrück fitted line, the MIC dot matrix, the Vevox poll 2 title, and the crossover figure's per-cell shading.
