# Critique Report — BIO1–BIO6 Content Audit

**Repository:** `/Users/ayushman/02-Resources/Bioengineering/Content`
**Date:** 2026-12-07
**Scope:** All six modules (BIO1–BIO6) of DTU 27020 Interdisciplinary Bioengineering
**Method:** Direct reading of `module.json`, `topics.json`, `source-items.json`, `glossary.json`, `parts/` (formulas/examples/theory/practice/exam), `calculators/`, `sims/`, and `site/` HTML for every module.

---

## Executive summary

The site is **substantially built out**. All six modules have a complete, consistent structure:

| Module | Topics | Formulas | Examples | Calculators | Sims | Exam items | Exercise items |
|--------|--------|----------|----------|-------------|------|------------|----------------|
| BIO1   | 10     | 29       | 31       | 14          | 5    | 17         | 13 (arrow-marked) |
| BIO2   | 10     | —        | —        | —           | 4    | 23         | 18 |
| BIO3   | 10     | —        | —        | 4           | 4    | 25         | 20 |
| BIO4   | 9      | —        | —        | 13          | 4    | 24         | none (no sheet) |
| BIO5   | 11     | —        | —        | 14          | 4    | 17         | 20 |
| BIO6   | 11     | —        | —        | 14          | 4    | 16         | none (no sheet) |

(Per the site `index.html` stats row: 60 topics, 159 formula cards, 181 worked examples, 67 calculators, 25 simulations, 237 practice questions.)

Every module has:
- A `module.json` with overview, priority notes, sources, and cross-module links
- A `topics.json` with per-topic priority, evidence mapping, formula/example/calculator/sim/exam IDs
- A `source-items.json` with the official exam-list and (where applicable) exercise sheet
- A `glossary.json` with term definitions linked to topics, formulas, examples, sims
- `parts/` with formula/example/theory/practice/exam JSON per topic
- `calculators/` and `sims/` with working interactive tools

The earlier flagged heading slip in `docs/modules/_pages/bio5/batch-01-6.md` (sub-heading printed "BIO6" on a BIO5 slide) has been corrected in the transcription (note on line 15).

No file edits were made during this review. Below is the module-by-module critique with concrete, prioritized improvement recommendations.

---

## BIO1 — The characteristics and physical requirements of life

### What is present and working

- 10 topics spanning course admin, what-is-life, energy/dissipation, water, origin-of-life, electrostatics/membrane capacitor, diffusion, osmosis, capillarity/flow, physical constraints/biomimicry.
- Priority tiering is explicit and evidence-based: quantitative core (Q1–Q5) marked high; conceptual support (C1–C12) medium; slides-only (Reynolds number, allometric law) low.
- 3 calculators (diffusion time, membrane capacitor, osmotic pressure) with worked exercise examples.
- 5 simulations (diffusion-vs-swimming, surface-to-volume, flow-regimes, Turing pattern, cell tonicity).
- `source-items.json` faithfully reproduces the 17 exam-list entries (5 quantitative Q1–Q5 + 12 conceptual C1–C12) and the full EX1 exercise sheet (5 questions, 13 arrow-marked quiz items BIO1-01 to BIO1-13 + 4 discussion parts).
- Honest gap disclosure in `priorityNotes`: dissipative structures (C10) and diffusion-driven pattern formation (C12) are named but never practised; turgor pressure (C9) is named but never quantified.

### Gaps and issues

1. **Turgor pressure (C9) unquantifiable.** The exam list names turgor pressure, introduced on slide p-47, but no exercise item quantifies it. A "calculate turgor" exam item would be unanswerable from module material. The site acknowledges this but does not supply a worked turgor example or calculator.
2. **Dissipative structures (C10) and diffusion-driven pattern formation (C12) are pure-recall risks.** Both are exam-list entries with 0 exercise items. The site flags them as the highest pure-recall risk but offers no retrieval practice.
3. **Reynolds number and allometric scaling law have 0 exam and 0 exercise items.** They are kept as background only. Their numbers are not anchored to any worked example.
4. **Slide p-37 capacitor formula discrepancy.** The slide prints `C = Aε₀/d` without `εᵣ`, understating capacitance by 5× for a lipid bilayer (`εᵣ = 5`). The module content correctly uses `C = ε₀εᵣA/d`, but this discrepancy is not explicitly flagged to students as a "slide vs model" caveat (it is noted in topics.json evidence but not on the theory page itself).

### Improvement recommendations

- **Add a turgor-pressure worked example and calculator** (van 't Hoff / π = cRT applied to plant cell turgor, using the osmotic-pressure calculator as a base). Map it to C9 / ex-i09.
- **Add retrieval-practice micro-quizzes** for C10 (dissipative structures) and C12 (Turing patterns) — the two highest pure-recall risks. Even a 2–3 item self-check would close the gap.
- **Add a Reynolds-number and allometric-law worked example** with real biological values (bacteria vs whale, mouse vs elephant metabolic rate), even though low priority, so the numbers are not "background only."
- **Make the slide-vs-model εᵣ caveat visible on the electrostatics theory page** so students are not confused when they see `C = Aε₀/d` on the slide but `εᵣ = 5` in the calculator.

---

## BIO2 — The central dogma — information flow in biology

### What is present and working

- 10 topics: central dogma, chromatin/epigenetics, translation/proofreading, genetic code, reading frames/ORFs, information content of cell, gene regulation, PCR/sequencing, DNA editing tools, applied biotech.
- Priority tiering from a full count of 46 items (23 exam + 23 exercise). Highest priority: information content and genome size (touched by 12 + 9 items).
- 4 simulations (proofreading fidelity, DNA compaction, lac-operon state, recognition specificity).
- Calculators for codon/sequence space, ORF chance, cell information budget, PCR amplification, CRISPR specificity.
- `source-items.json` reproduces all 23 exam items (6 applied A1–A6 + 17 qualitative Q1–Q17) and the full exercise sheet (BIO2-01 to BIO2-18 + 5 discussion parts).

### Gaps and issues

1. **PCR has no exercise backing.** Q5 asks for the PCR principle plus an exponential-amplification calculation, but no exercise or quiz item covers it. The site must supply the worked PCR maths alone (calculator `04-amplification.js` exists — verify it is linked from the PCR/sequencing theory page).
2. **Large slide-only areas with no exam or exercise support:** recombinant DNA and cloning vectors, cell factories and industrial biotechnology, GMOs, synthetic biology, DNA origami, Landauer's limit and bit erasure, genome privacy. These get pages but are "low" priority with no examIds.
3. **DNA data storage (Q16) is asked by exactly one item.** Thin coverage — worth one worked example at minimum.
4. **The exam set contains no multiple-choice and no graph-reading question.** The site's practice questions should match this shape (no MCQ, no graph reading) rather than introducing question types that will not appear.
5. **The "start codon then internal codons then stop, stop not counted" rule** from exercise 2a is not restated in 2b. The topics.json notes this rule is stated explicitly wherever used — verify it appears on the reading-frames theory page.

### Improvement recommendations

- **Promote the PCR worked example** to a prominent place on the PCR/sequencing theory page with the amplification formula `N₀·2ⁿ` and a worked cycle-count example (matching Q5).
- **Add one worked example for DNA data storage** (bits per nucleotide, bytes per genome, comparison to flash memory) to give Q16 more than single-item coverage.
- **Add a practice-question shape note** to the exam-prep section stating "no multiple-choice, no graph reading" so students do not prepare for the wrong format.
- **Verify the start/stop counting rule is stated explicitly** on the reading-frames-orfs theory page and in the ORF calculator notes.

---

## BIO3 — Proteins

### What is present and working

- 10 topics: structure/folding, misfolding/aggregation, entropic elasticity, protein machines/allostery, enzyme catalysis, protein engineering, antibodies/antivenom, protein production/turnover, proteins as materials/food, module orientation.
- 4 calculators (barrier-rate, stretch-force, antivenom dose, peptide mass/mz).
- 4 simulations (folding entropy funnel, directed evolution library, nitrogen fixation energy, HbS polymerisation threshold).
- `source-items.json` reproduces all 25 exam items (8 quantitative ex-i01 to ex-i08 + 17 qualitative ex-i09 to ex-i25) and the full EX3 exercise sheet (6 questions, BIO3-01 to BIO3-20).
- An `idMapping` block maps practice-question IDs to DTU Learn quiz IDs — excellent traceability.

### Gaps and issues

1. **Nitrogen fixation and antivenom dosing are unnamed in the exam list.** 7 of 20 quiz items (B05–B11) plus both discussion parts sit on topics with no exam-list bullet. The site teaches them well but they carry zero exam priority — students may under-prioritize them despite them being the largest calculation block.
2. **Four exercise pages missing** (caution 9 in topics.json for `proteins-as-materials-and-food`). No exercise link can be fully excluded for that topic — the site should flag which exercise pages are absent rather than leaving it ambiguous.
3. **Folding-entropy estimate (E5) is the only quantitative exam bullet with no matching exercise.** Pure-recall risk.
4. **Large lecture areas unnamed in the exam list:** phase separation and membraneless organelles, ATP synthase rotary motor, designed glucose-sensitive allostery, antibody diversity (V(D)J, somatic hypermutation, class switching), protein-materials block (amyloid, wastewater fibres, protein films, spider silk). These are read-and-recall only.
5. **Glossary `examIds` reference `ex-i09`/`ex-i10` for "four levels of protein structure"** — but ex-i09 is "recognize an amino acid" and ex-i10 is "folding forces". The structure-levels entry should map to ex-i08 ("Know what primary, secondary, tertiary and quaternary structure are"). Minor misalignment in glossary cross-references.

### Improvement recommendations

- **Add an explicit "exam priority 0 but graded" banner** on nitrogen-fixation and antivenom pages so students know these are heavily quizzed (7 of 20 items) even though unnamed on the exam list.
- **Clarify the missing exercise pages** for proteins-as-materials: state which of BIO3-17 to BIO3-20 (or which discussion parts) have no exercise counterpart, or remove the ambiguous caution.
- **Add a folding-entropy worked example** keyed to E5 / ex-i05 (ΔS ≈ −n·kB·ln 3 vs protein size) — the one quantitative exam bullet without an exercise.
- **Fix the glossary examId cross-reference** for "four levels of protein structure" (ex-i08, not ex-i09/ex-i10).
- **Add one worked example each** for phase separation, ATP synthase, and antibody diversity so the unnamed lecture areas are not entirely read-and-recall.

---

## BIO4 — An engineering perspective on evolution and ecology

### What is present and working

- 9 topics: mutation/genetic code, Darwinian framework, sources of genetic variability, molecular phylogenetics, viruses, laboratory evolution, biodiversity/mass extinction, ecosystem engineering, agriculture/planetary cycles, designing biology/governance (priority 0).
- 13 calculators and 4 simulations — the most calculators of any module despite having no exercise sheet.
- `priorityNotes` with an explicit, checkable tiering method: "3 or more exam questions = high, 1 or 2 = medium, none = low." Every topic page names the exam items it answers.
- Honest disclosure: 23 of 24 questions are qualitative; Q1 is the only calculation; no point/mark split printed; no exercise sheet.

### Gaps and issues

1. **No exercise sheet.** BIO1, BIO2, BIO3, and BIO5 each have one; BIO4 does not. The module.json and priorityNotes acknowledge this, but the site has no numbered exercise items (BIO4-01…) to anchor practice. The worked examples are "written for this module rather than reused from elsewhere."
2. **Designing biology and governance has 0 exam-list questions.** Its material (synthetic minimal genome, AI-designed phages, genetic algorithms) is real course content but priority 0. Only unnumbered prompts E1 and E7 touch it.
3. **Only Q1 asks for arithmetic.** Students get almost no calculation practice on this module, yet several topics carry formulas (Hardy-Weinberg, Needleman-Wunsch, molecular clock, GWAS z-test, gene-drive transmission, methane budget, etc.) with calculators that have no exercise anchor.

### Improvement recommendations

- **Introduce a lightweight exercise set** (e.g., BIO4-01 to BIO4-08, one or two calculation items per high-priority topic) anchored to the existing calculators: Hardy-Weinberg allele frequencies, Needleman-Wunsch alignment score, gene-drive fixation time, methane one-box budget, EC50 fold-shift. This directly addresses the "no exercise sheet" gap.
- **Add exam-practice questions in the two shapes the list actually uses:** derive-something (Q2, Q11, Q14) and interpret-a-dataset (Q11, Q17, Q18, Q22, Q23). The priorityNotes already says practice questions are built in these shapes — verify they appear on the exam-prep pages.
- **Clarify the priority-0 topic's status** on the designing-biology page: "zero exam priority, real course content, examined via prompts E1/E7 only" — so students do not ignore it entirely.

---

## BIO5 — The role of microorganisms

### What is present and working

- 11 topics: growth kinetics, microbial taxonomy, microbial metabolism, carbon/climate, microbial planet, omics/microbiomes, biofilms, evolution/gene transfer, antibiotics/resistance, applications/hazards.
- 14 calculators and 4 simulations — strong quantitative coverage for a module the priorityNotes describes as "light until it is not."
- `source-items.json` reproduces all 17 exam items and the full exercise sheet (7 questions, BIO5-01 to BIO5-20).
- Explicit priority tiering weighted toward the 20 graded quiz items (the exam list carries no marks).
- Three "traps" documented: mixed-culture target is 10⁹ not 10⁸; growth rate taught both as µ = 0.693/g and as the two-count form; E13 (heterogeneity advantage = bet-hedging) is not stated outright on the slides.

### Gaps and issues

1. **Substantial lecture areas not asked at all:** DMS–cloud–albedo feedback, iron fertilisation and glacial rock flour (E6 asks only how to facilitate ocean CO₂ uptake), self-healing bio-concrete, industrial methanisation and Power-to-X, permafrost record of ancient resistance. These are "background, not revision targets" but occupy slides.
2. **Low-priority items that are still graded:** synthetic-biology definition (E9), niche ubiquity (E1), methane-mitigation sub-item (B09) — graded but asked in a single sentence. Students may over-invest or under-invest.
3. **The 10⁹ vs 10⁸ trap and the bet-hedging trap** are documented in priorityNotes but should be surfaced as explicit "watch out" callouts on the relevant theory pages (growth kinetics, evolution/gene transfer).

### Improvement recommendations

- **Add "not examined" labels** to the DMS/cloud/iron-fertilisation, bio-concrete, and industrial-methanisation pages so students do not revise them as exam targets.
- **Add "watch out" callouts** on growth-kinetics (10⁹ target, two µ forms) and evolution/gene-transfer (bet-hedging for E13) theory pages.
- **Clarify low-vs-graded status** for E9/E1/B09: "graded, single sentence — know the definition, do not over-study."

---

## BIO6 — AI and big data in biology

### What is present and working

- 11 topics: AI framing, omics/big data, ML foundations, training/validation, neural networks, protein structure prediction, transformers/attention, diffusion/generative models, de novo design/therapeutics, quantum computing/ethics/outlook.
- 14 calculators and 4 simulations — strong interactive coverage.
- Priority tiering from 30 items (16 exam questions + 14 Vevox polls standing in for exercises, since no BIO6 exercise sheet exists).
- Explicit note that the exam-list file is named BIO5 but contains AI content — good transparency.
- Explicit note that E9 (transfer learning) is taught from the exam list's definition because the slides never introduce it — an honest gap closure.

### Gaps and issues

1. **No BIO6 exercise sheet.** Vevox polls (14) stand in for exercises. Poll P04 and P14 are flagged `rendered: false` — two polls did not render and their content is unavailable.
2. **De novo design and therapeutics has zero exam-list coverage and no poll.** Real course content (2024 Nobel Prize, snakebite burden, pMHC minibinders, CAR-T, closed-loop pipeline) kept at low priority.
3. **Seven substantial lecture areas have zero exam coverage:** MoleculeNet benchmarks, AlphaGenome, quantum computing/hybrid peptide pipeline, CAR-T, snakebite-antitoxin, codon table, pLDDT/PAE, industry projects. Kept as context only.
4. **The exam list never asks for arithmetic** — 9 recall, 7 explanation, 2 comparison. The site's calculators (least-squares, attention, structure score, diffusion forward/reverse, circuit success) are excellent but have no exam anchor; students may not know which to prioritize.
5. **E9 (transfer learning)** — the slides never mention transfer learning, fine-tuning, pre-trained models, or self-distillation. The site teaches it from the list's definition; verify this is clearly flagged as "exam-list only, not on slides."

### Improvement recommendations

- **Fix or remove the two unrendered polls** (P04 in omics/big data, P14 in quantum/ethics). Either re-render them from source or mark them "not available" so students are not sent to missing content.
- **Add exam-shape guidance** stating "no arithmetic on the exam — 9 recall, 7 explanation, 2 comparison" so students drill reading CASP/GDT bars and loss curves rather than computing from them.
- **Flag calculator priority:** mark which calculators map to exam items (e.g., structure-score → E1/E5/E6, attention → E15, least-squares → E8/E11) and which are context-only (quantum circuit, forward/reverse diffusion).
- **Keep the "exam-list only" flag on transfer learning** prominent on the ML-foundations page.

---

## Cross-cutting issues (all modules)

### 1. No unified cross-module concept graph
Each module's `related` array names the other five modules with a one-line note, but there is no navigable knowledge map linking, e.g., "diffusion" (BIO1) → "random walks" (BIO6) → "protein folding" (BIO3). The `npm run knowledge-map` script exists — verify it produces a browsable graph and surface it on the site.

### 2. Search coverage
`site/assets/js/search-index.js` and `src/_shared/js/search.js` exist. Verify the search index includes all glossary terms, formulas, and examples across all six modules, and that searching "osmotic pressure" or "Shannon entropy" returns the right topic page.

### 3. "Never practised" / "never quantified" flags
Several topics carry `neverQuantified: true` or `neverPractised: true` (BIO6 topics especially). These are pure-recall risks. Consider adding a single "exam risk" badge on topic pages that are exam-listed but have no quiz/exercise backing.

### 4. Build/validation pipeline
`package.json` has `validate`, `audit`, `check:content`, `check:numbers`, `build`, `test`, `test:e2e`. These should be run after any content change to catch broken ID references (formulaIds/exampleIds/calculatorIds/simIds/examIds that point to nothing). No broken references were found in the files read, but a full `npm run check` pass is recommended.

### 5. Inconsistent calculator/sim loading convention
BIO1 uses a root `calculators.js` + `sims.js`; BIO2–BIO6 use individual files in `calculators/` and `sims/`. This is not a bug, but an inconsistency worth documenting for future maintainers.

---

## Priority action list

| Priority | Module | Action | Why |
|----------|--------|--------|-----|
| High | BIO1 | Add turgor-pressure worked example + calculator (C9 / ex-i09) | Named in exam, never quantified — unanswerable today |
| High | BIO1 | Add retrieval practice for C10 (dissipative structures) and C12 (Turing patterns) | Highest pure-recall risk, 0 exercise items |
| High | BIO2 | Promote PCR worked example + amplification calculator | Q5 requires it, no exercise backing |
| High | BIO3 | Add folding-entropy worked example (E5 / ex-i05) | Only quantitative exam bullet with no exercise |
| High | BIO3 | Fix glossary cross-reference: structure levels → ex-i08 | Misaligned examIds |
| High | BIO4 | Add lightweight exercise set (BIO4-01…) anchored to existing calculators | Only module without an exercise sheet |
| Medium | BIO3 | Add "graded but unnamed on exam list" banner for nitrogen fixation & antivenom | 7 of 20 quiz items, zero exam priority |
| Medium | BIO5 | Add "not examined" labels to DMS/cloud, bio-concrete, industrial methanisation | Substantial slide area, zero exam coverage |
| Medium | BIO6 | Fix/remove unrendered polls P04 and P14 | Missing content students may be sent to |
| Medium | BIO6 | Add exam-shape guidance ("no arithmetic, 9 recall / 7 explanation / 2 comparison") | Prevents wrong study strategy |
| Medium | BIO2 | Add DNA data storage worked example (Q16) | Single-item coverage, thin |
| Low | BIO1 | Add Reynolds-number + allometric-law worked examples | Currently "background only" |
| Low | BIO1 | Make slide-vs-model εᵣ capacitor caveat visible on theory page | Potential student confusion |
| Low | All | Run `npm run check` (validate + audit + check:content + check:numbers + build + test) | Catch broken ID references |
| Low | All | Surface `knowledge-map` output as a browsable cross-module concept graph | No unified navigation today |

---

## Overall verdict

The BIO1–BIO6 content is **complete, well-structured, and evidence-grounded**. Every module traces its topics, formulas, examples, calculators, and sims back to the official lecture slides, exercise sheets, and exam-question lists, with honest disclosure of where the exam list is silent. The main remaining work is **gap closure** (turgor pressure, folding entropy, PCR worked example, unrendered polls) and **study-strategy guidance** (exam-shape guidance, pure-recall badges, calculator priority flags) rather than major content creation. No content appears to be missing from the source documents; the risks are around practice and prioritization, not coverage.
