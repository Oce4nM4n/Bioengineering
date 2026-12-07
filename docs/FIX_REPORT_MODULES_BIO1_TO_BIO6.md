# Fix Report: BIO1–BIO6 Module Content — DTU 27020 Bioengineering Exam-Prep Site

**Purpose:** A detailed, agent-ready work list for improving all six module content directories (`src/bio1` … `src/bio6`) so that formulas, theories, equations, glossary keywords, example questions, calculators, simulations, and exam mapping are complete, correct, and easy to use.

**Source of findings:** Six read-only subagent critiques, one per module (BIO1–BIO6). No files have been edited yet. This report is the input to the fix phase.

**Health rating convention:** GREEN = complete & correct; AMBER = good per-item quality but systemic data-layer defects; RED = missing/broken core content. **All six modules rate AMBER.**

---

## How to use this report

This report is organized so an implementer can work module-by-module. Each module section ends with a **Prioritized fix list** (High / Medium / Low) containing specific file paths, item IDs, and the exact change to make. The cross-module section lists issues that repeat across modules and should be fixed with a consistent pattern everywhere.

Before editing any file:
1. Read the referenced file first (do not edit blind).
2. After each change, run `npm run validate` and `npm run check:content` from the repo root.
3. If you touch LaTeX, verify it renders (katex is a dependency).
4. Commit per module so changes are reviewable in small units.

Repo root: `/Users/ayushman/02-Resources/Bioengineering/Content`

---

# Part 1 — Cross-module systemic issues (affect all six modules)

These defects repeat in every module. Fix them once per module using the same pattern.

## CX-1. Exam ID join is broken (HIGH, every module)

`topics.json` `examIds` use an invented `bioX-q-<topic>-<n>` pattern that does not resolve to real item IDs. `source-items.json` `examList` uses `ex-i*` (BIO1–BIO5) or `ex-q*` (BIO6). There is no machine-readable mapping between the two, so a topic cannot prove which exam bullets it covers, and automated coverage checking cannot work.

**Fix per module:** Either (a) rename `topics.json` `examIds` to the real `ex-i*`/`ex-q*` IDs from `source-items.json`, or (b) add a mapping table (`examListIds` per topic, or a separate mapping file) joining `bioX-q-*` → `ex-i*`/`ex-q*`. Remove phantom exam IDs from topics that have zero exam items (e.g. BIO1 `bioengineering-course`, BIO2 `applied-biotech`, BIO4 `designing-biology-and-governance`).

## CX-2. Duplicate `ex-i01..ex-i07` IDs across two groups with different text (HIGH, BIO1–BIO5)

`source-items.json` `examList` reuses `ex-i01`…`ex-i07` in both the quantitative and conceptual groups, with different text for the same ID (e.g. BIO3 `ex-i01` = "sequence diversity" in group 0 but "primary/secondary/tertiary/quaternary structure" in group 1). BIO6 uses `ex-q01..ex-q16` (no duplicates) but still has no join to `topics.json`.

**Fix per module (BIO1–BIO5):** Renumber the second group so every exam item has a unique, stable ID (e.g. `ex-i08`…`ex-i17` or a distinct prefix).

## CX-3. No dedicated glossary (MEDIUM, every module)

Key terms are defined inline inside formula `variables[]` blocks and theory pages, but there is no consolidated glossary file. A reviewee cannot look up all definitions in one place. Terms missing dedicated definitions include: turgor pressure, dissipative structures, Turing/pattern formation, van 't Hoff factor (BIO1); operon/regulon (BIO2); LUCA, Baltimore groups, Hardy–Weinberg, gene drive (BIO4); bet-hedging, plate-count anomaly, rRNA marker (BIO5); hinge loss, GDT, pLDDT, PAE, soft margin (BIO6).

**Fix per module:** Add a `glossary.json` (or `parts/glossary.json`) collecting terms with definition, topic cross-reference, and formula/example cross-references.

## CX-4. Examples do not point forward to exam items (MEDIUM, most modules)

Examples carry `topicIds` and `formulaIds` (backward) but no `examIds` or `quizIds` (forward), so a worked example cannot be traced to the graded item it prepares.

**Fix per module:** Add `examIds`/`quizIds` arrays to each example, populated from `source-items.json`.

## CX-5. Orphaned or misassigned calculator/sim references (HIGH, most modules)

`topics.json` `calculatorIds`/`simIds` reference IDs that do not exist in `calculators.js`/`sims.js` (or the per-topic calculator/sim JS files), or reference calculators that belong to a different topic.

**Fix per module:** Audit every `calculatorIds`/`simIds` entry against the actual registered IDs. Either wire the orphan into the correct topic's `calculatorIds`/`simIds`, or remove the orphaned reference. Do not leave dead IDs.

## CX-6. Read-and-recall topics never quantified / never practised (MEDIUM, every module)

Several topics are named in the exam list and explained on slides, but have no calculation, no worked example, and no simulator — so a "calculate" exam item on them would be unanswerable from module material. Modules already flag these honestly (e.g. BIO1 turgor/C9, C10 dissipative structures, C12 pattern formation; BIO3 antivenom Q4; BIO5 E13 heterogeneity/bet-hedging; BIO6 E9 transfer learning).

**Fix per module:** For each admitted gap, either (a) add a worked example + calculator/sim with a number, or (b) explicitly mark the topic/formula as `neverQuantified: true` / `neverPractised: true` so students know it is recall-only. Do not leave the gap silent.

## CX-7. module.json vs topics.json priority contradictions (MEDIUM, most modules)

`module.json` `priorityNotes` sometimes claims a topic has "0 exam entries" while `topics.json` gives it exam IDs (e.g. BIO1 claims Fick's law/Reynolds/allometric have 0 exam entries, but Q1 is diffusion). Or a topic is priority "low" with "0 of 46 items" yet still carries 3 phantom examIds (BIO2 `applied-biotech`).

**Fix per module:** Reconcile `module.json` priority claims with `topics.json` `examIds` and `evidence` counts. If a topic is slides-only/reference, say so in `evidence` and remove phantom exam IDs.

## CX-8. Symbol/unit completeness unverified outside the best-audited topics (MEDIUM, most modules)

BIO1 growth-kinetics/carbon-and-climate and BIO2 formulas were audited for symbol+unit completeness; other formula topics were not re-verified (e.g. BIO5 `biofilms-diffusion-time` where slide p-39 doesn't name L and D; BIO6 calculators leaving `unit: ''` for dimensionless quantities).

**Fix per module:** Audit every formula variable for `symbol` + `name` + `unit` + `description`. Fill in missing units; standardize dimensionless as `unit: "—"` or `unit: ""` consistently.

---

# Part 2 — Per-module detailed findings and fix lists

## Module BIO1 — "The characteristics and physical requirements of life"

**Path:** `src/bio1/` — `module.json`, `topics.json`, `content.json`, `calculators.js`, `sims.js`, `source-items.json`; slides under `docs/modules/_pages/bio1/batch-XX-6.md` (14 batches).

**Health: AMBER.** Skeleton coherent; material that exists is high quality; but coverage is a shell — content.json implements 2 of ~27 referenced formulas and 1 of ~31 referenced examples; calculators.js registers 3 of 9 referenced calculators; sims.js registers 2 of 5 referenced sims; exam mapping uses invented IDs.

### Formulas / equations
**Present & well-formed (2):** `bio1-capacitor` (`C = ε₀εᵣA/d`, all 5 variables with units, assumptions, rearrangements Q/E/N, worked example); `bio1-diffusion-time` (`t ≈ x²/(2D)`, variables t/x/D with units, rearrangements D/x, worked example 5 s for 100 µm).

**Missing / orphaned (HIGH):** content.json implements none of these topic-referenced formulaIds:
- `bio1-f-diffusion-fick-law`, `bio1-f-diffusion-stokes-einstein`, `bio1-f-diffusion-swim-vs-wait`
- `bio1-f-osmosis-ideal`, `bio1-f-osmosis-u-tube`, `bio1-f-osmosis-solute-fraction` (Π = cRT never formalised)
- `bio1-f-capillarity-and-flow-jurin`, `bio1-f-capillarity-and-flow-poiseuille`, `bio1-f-capillarity-and-flow-reynolds`
- `bio1-f-physical-constraints-and-biomimicry-allometric-law` (Y = Y₀M^b), `-size-limit-scaling`, `-poiseuille-flow`
- `bio1-f-what-is-life-entropy-budget`, `bio1-f-what-is-life-gibbs-free-energy`, `bio1-f-energy-and-dissipation-capacitor-energy`, `bio1-f-energy-and-dissipation-entropy-production`, `bio1-f-origin-of-life-carbon-isotope-ratio`, `bio1-f-origin-of-life-autocatalytic-growth`
- `bio1-f-electrostatics-atp-budget`, `bio1-f-electrostatics-ion-count`, `bio1-f-electrostatics-excess-charge`

**Unit/exponent error spotted in source (HIGH):** `docs/modules/_pages/bio1/batch-14-6.md`, ex1 p-5 Question 5, prints average velocity `v = Δp·d/(32ηL)`. Dimensionally that yields 1/s, not m/s; derived correctly from Poiseuille `Q = πΔp d⁴/(128ηl)` over `A = π(d/2)²` it must be `v = Δp·d²/(32ηL)` — the `d²` is missing in the source transcription.

**Minor inconsistency:** slide p-37 prints `C = Aε₀/d` without εᵣ, while the exercise sheet and content.json use `C = ε₀εᵣA/d` with εᵣ = 5.

### Theories / summaries
Eleven topics in topics.json, each with summary/priority/sources/absorbs/evidence. Accurate where checkable against batches 01/07/14.

**Admitted gaps (still open):** C10 dissipative structures and C12 diffusion-driven pattern formation named in exam list, explained on slides, never practised (highest pure-recall risk). C9 turgor pressure introduced on slide p-47, never quantified. C7 RNA-world argument never practised.

**Contradiction to fix:** module.json "Low — slides only" claims Fick's law, Reynolds number, allometric scaling each have 0 exam entries, but Q1 is diffusion (quantitative). topics.json diffusion topic claims Q1 + C12 + BIO1-06..BIO1-10 + 2 bonus = 8 items.

### Glossary / key words
No dedicated glossary in src/bio1/. Definitions scattered across formula variable lists and topic one-liners. Key exam terms without dedicated definitions: turgor pressure (C9), dissipative structures (C10), Turing/pattern formation (C12), allometric scaling (C8-adjacent), RNA world (C7), van 't Hoff factor (only in a calculator description).

### Example questions
**One example exists:** `bio1-example-capacitor` — excellent model (prompt, givens with unit conversions, numbered steps with math, answer, units, verification, common mistakes, alternatives, tied to topic `electrostatics`, formula `bio1-capacitor`).

**~30 orphaned exampleIds:** not one exists in content.json: `bio1-e-bioengineering-course-1/2/3`, `bio1-e-what-is-life-1..3`, `bio1-e-energy-and-dissipation-1..3`, `bio1-e-water-1..3`, `bio1-e-origin-of-life-1..3`, `bio1-e-electrostatics-1..3`, `bio1-e-diffusion-1..3`, `bio1-e-osmosis-1..3`, `bio1-e-capillarity-and-flow-1..3`, `bio1-e-physical-constraints-and-biomimicry-1..3`. No worked examples for Q1–Q4 quantitative items (diffusion 20 nm/100 µm/1 m; Stokes–Einstein protein; osmotic pressure of 26.3% brine; Jurin radius for 100 m; Poiseuille 5 µm capillary at 3000 Pa/cm) even though batch-14 supplies every datum.

**Transcription artifact:** batch-14-6.md writes quiz IDs as `BI01-01` (zero) instead of `BIO1-01` in several places (ex1 p-1 through p-5); source-items.json uses `BIO1-01..BIO1-13` correctly.

### Calculators / simulations
**Registered & consistent:** `bio1-diffusion-time`, `bio1-membrane-capacitor`, `bio1-osmotic-pressure` (correct arithmetic, canonical units convention documented). Sims: `bio1-diffusion-vs-swimming` (crossover x* = 2D/v ≈ 33 µm), `bio1-surface-to-volume` (A/V = 3/r).

**Orphaned references (HIGH):** CalculatorIds referenced but missing from calculators.js: `bio1-free-energy-budget`, `bio1-atp-budget` (needed for C5/C6 and EX1 1a: 2000 kcal/day → mass of ATP), `bio1-capillary-rise`, `bio1-poiseuille-flow`. SimIds referenced but missing: `bio1-flow-regimes` (Reynolds number has no sim), `bio1-turing-pattern` (C12 pattern formation has no sim), `bio1-cell-tonicity` (C9 turgor has no sim).

### Exam mapping (Q1–Q5 quantitative, C1–C12 conceptual)
source-items.json contains a complete, faithful exam list (17 entries, 31.8.2026): quantitative ex-i01..ex-i05 (Diffusion, Osmotic pressure, Pressure-driven flow, Capillarity, Electrostatic potential/charge separation) and conceptual ex-i01..ex-i12 (C1..C12 texts). **Problem: the examList reuses ids ex-i01..ex-i05 across both groups** (collision).

**Bigger problem:** topics.json `examIds` are all invented placeholders — `bio1-q-<topic>-1`..`-4` for every topic, including `bioengineering-course` (module.json itself says no exam entries). None match `ex-i01..ex-i12`, so the exam→topic mapping is decorative, not functional.

### Ease of use
module.json overview is rich and the "honest gaps" framing is good practice. But with only one worked example and three calculators, a student preparing for Q1–Q4 must leave the site to practise the quantitative core.

### BIO1 Prioritized fix list

**High**
1. Implement the ~25 missing formulas in `content.json` (Fick's law, Stokes–Einstein, Jurin, Poiseuille, Reynolds, osmotic pressure Π = cRT with van 't Hoff factor, allometric law Y = Y₀M^b, Gibbs free energy, entropy production, ATP budget, isotope ratio, ion count, excess charge) with LaTeX, per-variable units, assumptions, and rearrangements.
2. Add worked examples for the quantitative exercise items (diffusion 20 nm/100 µm/1 m; Stokes–Einstein protein; brine osmotic pressure; Jurin 100 m redwood; Poiseuille 5 µm capillary; ATP 2000 kcal/day), each with prompt/givens/steps/answer/verification/common mistakes, tied to quiz IDs BIO1-01..BIO1-13.
3. Fix exam mapping: replace invented `bio1-q-*` examIds with real references (Q1–Q5 / ex-i01..ex-i12) from source-items.json; fix the duplicate ex-i ids across the two groups.
4. Register missing calculators (`bio1-atp-budget`, `bio1-free-energy-budget`, `bio1-capillary-rise`, `bio1-poiseuille-flow`) or delete the orphaned references; register missing sims (`bio1-flow-regimes`/Reynolds, `bio1-turing-pattern`, `bio1-cell-tonicity`) or delete references. Use `d²` in any Poiseuille velocity expression (source sheet typo).

**Medium**
5. Add a dedicated BIO1 glossary covering turgor pressure, dissipative structures, Turing/pattern formation, van 't Hoff factor, allometric scaling, RNA world.
6. Resolve the module.json vs topics.json contradiction on Fick's law/Reynolds/allometric "0 exam entries" (Q1 is diffusion).
7. Note slide p-37 `C = Aε₀/d` vs exercise sheet `ε₀εᵣ` inconsistency if harmonizing formula displays.

**Low**
8. Correct `BI01` → `BIO1` quiz-ID typos in `docs/modules/_pages/bio1/batch-14-6.md`.
9. Verify topic `sources`/`absorbs` mappings for batches 02–06, 08–13 against unread slide transcriptions.

---

## Module BIO2

**Path:** `src/bio2/` — `module.json`, `topics.json`, `source-items.json`, `parts/formulas-*.json` (10), `parts/examples-*.json` (18), `parts/theory-*.json` (10), `parts/exam.json`, `calculators/` (8 `.js`), `sims/` (4 `.js`).

**Health: AMBER.** Internally coherent and well-executed at per-item level (every example has prompt/given/steps/answer/verification/commonMistakes; LaTeX valid; variables named with units; traps documented). Undermined by systemic mapping problems: topics.json over-claims exam coverage (40 claimed vs 23 actual), source-items.json collides exam IDs across two groups, one whole topic (applied-biotech) has zero exam and zero exercise items, PCR calculator duplicated, three calculators orphaned.

### Formulas / equations
All 10 `formulas-*.json` exist, follow the same schema (LaTeX valid, every variable named with unit, assumptions, rearrangement, worked example, commonMistakes). No wrong formulas.

**Minor typos:** `theory-pcr-sequencing.json` repeatedly writes "chromotographically" (misspelling of "chromatographically"). `theory-central-dogma.json` notes the slide prints "4³ = 16 amino acids" in one caption while the body says 64 codons — exam.json traps flag this same conflict ("use 64").

### Theories / summaries vs exam list
`parts/exam.json` is comprehensive: 46 countable items (23 exam questions A1–A6 applied + Q1–Q17 conceptual, plus 23 exercise-sheet items B01–B18 + 5 discussion parts). Maps each focus area to topicIds with priority and evidence counts.

`topics.json` claims 4 examIds per topic × 10 topics = **40 claimed**, but only **23 actual exam questions**. examIds (e.g. `bio2-q-central-dogma-1`…`-4`) do not correspond to real item IDs used elsewhere — a parallel, unused numbering scheme. Evidence strings sometimes contradict claimed counts (e.g. `dna-editing-tools` says Q17 is the only exam item yet claims 4 examIds; `applied-biotech` says "No item tests cell factories" yet claims 3 examIds).

### Glossary / key words
Present but distributed: each `theory-*.json` contains `blocks` with `type: "note"`, `variant: "key"` (key points), `variant: "mistake"` (classic errors), `variant: "exam"` (what the examiner asks). Key terms defined inline (e.g. "operon: one promoter, one polycistronic mRNA"; "regulon: one transcription factor switches a set of otherwise unrelated genes"). No separate glossary file.

### Example questions
All 18 example files read (6 topics × 3 examples). Each has id/category/title/difficulty/prompt/given/recognise/concepts/steps (text+math)/answer/units/verification/commonMistakes/alternatives/topicIds/formulaIds. Strong consistency.

**Gaps:** `bio2-e-gene-regulation-2` and `bio2-e-gene-regulation-3` have empty `formulaIds: []` (appropriate for conceptual, but worth noting).

### Calculators / sims
8 calculators; 4 sims. All sim IDs referenced by exactly one topic each (no orphaned sims).

**Calculators:**
- `seqspace-codon` (01-codon.js) — referenced by central-dogma & genetic-code ✓
- `orf-finder-chance` (02-finder-chance.js) — referenced by reading-frames-orfs & applied-biotech ✓
- `cell-information-budget` (03-information-budget.js) — referenced by information-content-of-cell ✓
- `pcr-amplification` (04-amplification.js) — referenced by pcr-sequencing ✓
- `pcr-copies` (05-pcr-amplification.js) — **DUPLICATE** of pcr-amplification (same formula `N_n = N_0(1+E)^n`), NOT referenced by any topic
- `sequence-space` (06-sequence-space.js) — **ORPHAN** (genetic-code references only `seqspace-codon`)
- `crispr-specificity` (07-crispr-specificity.js) — **ORPHAN** (dna-editing-tools has empty `calculatorIds`)
- `codon-space` (08-codon-space.js) — **ORPHAN/sub-split** of 01-codon

No `calculators.js`/`sims.js` index files exist (directory pattern replaces them).

### Exam mapping completeness
40 claimed exam IDs vs 23 actual. `practice-*.json` contain 3 practice items per topic (e.g. `bio2-q-central-dogma-1` to `-3`), but central-dogma has a 4th `bio2-q-central-dogma-4` which is an ORF probability question thematically misplaced under central-dogma rather than reading-frames-orfs. `applied-biotech` has 3 examIds in topics.json despite exam.json saying 0 items test it.

### Ease of use
Four topics lack quantitative practice: applied-biotech (0 of 46 items test it), dna-editing-tools (recombinant-DNA/vector half has no exam/exercise items; only Q17 CRISPR examined), gene-regulation (Q12–Q14 qualitative, no exercise item backs them), central-dogma (4 exam items all qualitative Q2/Q3/Q7/Q8, no exercise item covers it).

### Cross-check source-items.json vs topics.json
ID collision: `ex-i01..ex-i06` reused across applied and qualitative exam groups. No canonical ID linkage between topics.json, source-items.json, and practice files. exam.json lede (46 items) is the only authoritative count and is not cross-referenced programmatically.

### BIO2 Prioritized fix list

**High**
1. Fix exam ID mapping: reduce `examIds` per topic to actual examined items, make them resolve to real IDs used in practice-*.json/source-items.json. Remove the 3 phantom `examIds` from `applied-biotech` (0 items test it).
2. Resolve source-items.json ID collision: namespace `ex-i01..ex-i06` (e.g. `ex-i-applied-01..06`, `ex-i-qual-01..17`) so each ID is unique.
3. Add quantitative practice for never-practised topics: central-dogma, gene-regulation, dna-editing-tools (restriction/CRISPR specificity) — at least one calculation practice item each tying to `bio2-f-gene-regulation-lac-operon-and-gate`, `bio2-f-dna-editing-tools-restriction-site-frequency`, `bio2-f-dna-editing-tools-crispr-guide-specificity`.

**Medium**
4. Deduplicate/remove orphan calculators: `pcr-copies` (05) duplicates `pcr-amplification` (04) — keep one, update `pcr-sequencing` `calculatorIds` to point at the survivor. Either wire `sequence-space`, `crispr-specificity`, `codon-space` into their topics' `calculatorIds` or remove them.
5. Fix theory typos: "chromotographically" → "chromatographically" in `theory-pcr-sequencing.json`; reconcile "4³ = 16 vs 64" caption conflict.
6. Populate empty `formulaIds`: `bio2-e-gene-regulation-2` and `-3` — document why empty or tie to lac-operon AND-gate formula.

**Low**
7. Consolidate glossary: key terms defined per-topic inside theory files; a consolidated glossary would improve ease of use.
8. Add applied-biotech assessment items or demote: it has 0 exam/0 exercise items but retains a topic page, calculator reference, and 3 examples — internally contradictory with priority "low".

---

## Module BIO3 — "Proteins"

**Path:** `src/bio3/` — `module.json`, `topics.json`, `source-items.json`, parts JSON files; slides under `docs/modules/_pages/bio3/batch-XX-6.md` (13 batches).

**Health: AMBER.** Strong structural cross-referencing, well-formed example/question scaffolding, no orphan calculator/sim IDs, but marred by duplicate exam item IDs, a unit error in theory text, an exam-list gap for antivenom dosing, and several read-and-recall-only topics with no quantitative practice.

### Formulas / equations
9 topics with formulaIds resolving to topics: protein-structure-and-folding (levinthal-state-count, folding-entropy-penalty, folding-free-energy); misfolding-and-aggregation (lattice-mixing-free-energy, critical-chi, hbs-polymerisation); entropic-elasticity (entropic-force, ss-vs-ds-dna-force); protein-machines-and-allostery (nernst-reversal-potential, pump-free-energy, hill-cooperative-binding); enzyme-catalysis (barrier-rate, energy-per-mole-ammonia, catalyst-mass, michaelis-menten, barrier-rate-ratio); protein-engineering (sequence-space, library-size, library-hits, arrhenius); antibodies-and-antivenom (ld50-victim-count, antivenom-vial-dose); protein-production-and-turnover (sp-peptide-yield, peptide-mass-to-charge); proteins-as-materials-and-food (self-assembly-equilibrium, strength-toughness, metal-binding-capacity).

**Wrong / flagged (HIGH):** Unit inconsistency in theory text: `ΔS ≈ -100 k_B ≈ -200 kJ/mol` — entropy quoted in kJ/mol instead of kJ/(mol·K). Same error correctly flagged as a commonMistake in examples but appears in theory text itself, a direct contradiction. Example `bio3-e-protein-structure-and-folding-2` uses `k_B = 8.314 J/(mol·K)` as the "given" — this is actually the gas constant R, not Boltzmann's constant k_B; the math is correct (uses R) but the symbol label is wrong.

`sp-peptide-yield` is consistently `Y = 0.99^n` (n = number of couplings) — chemically treats n as couplings rather than residues; the n-residue vs n-coupling distinction is explained in examples but not always in the formula label.

### Theories / summaries
All 10 topics have summary/absorbs/sources/evidence. Exam list E1-E24 mapped through topic examIds.

**Gaps:** Antivenom dosing (exercise Q4, BIO3-08/BIO3-09) is quantitatively rich but **not in the exam list** — topics.json flags this as "caution 2". Module orientation / BIO2 recap / take-homes topic has no exam bullets and no quiz items — slides-only, low priority (correctly flagged). Misfolding & aggregation: only E12 in exam list, no quiz item — read-and-recall only. Protein machines & allostery: E13/E14 in exam list but untested in detail — read-and-recall only. Proteins as materials & food: E23/E24 with no quiz item — read-and-recall only.

### Glossary / key words
No formal glossary section found. Examples carry `concepts` arrays (good), but there is no consolidated key-words/glossary artifact cross-referenced to topics. The exam list itself serves as a loose concept inventory (E1-E24).

### Example questions
Well-structured across all topics. Each example: id/category/title/difficulty/prompt/given[]/recognise/concepts[]/steps[] (with math)/answer/units/verification[]/commonMistakes[]/alternatives[]/topicIds[]/formulaIds[]. Prompt/givens/steps/answer/verification/common-mistakes present and consistent. Tied to formulaIds and topicIds: present. 3 examples per topic for most topics; module-orientation has 0 examples (appropriate).

**Minor issue:** example `bio3-e-protein-structure-and-folding-2` mislabels `k_B = 8.314 J/(mol·K)` (actually R).

### Calculators / sims
All IDs resolve — **no orphans**:
- enzyme-barrier-rate (calculators/01-barrier-rate.js) → enzyme-catalysis
- entropic-stretch-force (calculators/02-stretch-force.js) → entropic-elasticity
- antivenom-dose (calculators/03-dose.js) → antibodies-and-antivenom
- peptide-mass-mz (calculators/04-mass-mz.js) → protein-production-and-turnover
- folding-entropy-funnel (sims/01-entropy-funnel.js) → protein-structure-and-folding
- directed-evolution-library (sims/02-evolution-library.js) → protein-engineering
- nitrogen-fixation-energy (sims/03-fixation-energy.js) → enzyme-catalysis (+ protein-machines)
- hbs-polymerisation-threshold (sims/04-polymerisation-threshold.js) → misfolding-and-aggregation

`nitrogen-fixation-energy` sim listed under both enzyme-catalysis and protein-machines-and-allostery — cross-topic reuse, not an error.

### Exam mapping coverage
**Critical issue (HIGH):** duplicate exam item IDs in `source-items.json`: `examList.groups[0]` ("Important concepts") and `groups[1]` ("Other concepts") both use IDs `ex-i01` through `ex-i07` with different text for the same ID (e.g. `ex-i01` = "sequence diversity/sequence space" in group 0 but "primary/secondary/tertiary/quaternary structure" in group 1). Breaks any ID-based cross-reference from topics to exam items.

15 of 20 quiz items calculate (per exam.json) — good calculation focus. Antivenom dosing (exercise Q4) not in the exam list despite being a full quantitative exercise. 4 of 20 quiz items non-calculation (recall/interpretation).

### Ease of use
Scannable: examples use consistent structure (prompt → givens → recognise → steps → answer → verification → commonMistakes). Batch slides text-extracted with clear section headers.

**"Never quantified" gaps:** Module orientation/take-homes: slides-only, no numbers (appropriate for low priority). Misfolding/aggregation, protein machines, proteins-as-materials: read-and-recall only, no quantitative items.

**"Never practised" gaps:** Several topics have examIds pointing to practice questions (`bio3-q-*`) but no corresponding quiz items (BIO3-01..BIO3-20) — practice question IDs and quiz IDs are separate numbering systems, making coverage hard to verify by ID matching alone. No glossary/key-words artifact to scan.

### Cross-check source-items.json vs topics.json
| Check | Result |
|---|---|
| 6 exercise questions in source-items.json | Present (Q1–Q6, parts 1a–6c) |
| Quiz IDs BIO3-01..BIO3-20 map to exercise parts | All 20 present across Q1–Q6 |
| topics.json examIds (bio3-q-*) vs source-items quiz IDs (BIO3-*) | Different numbering systems — no direct ID overlap |
| Duplicate ex-i01..ex-i07 in both examList groups | **CONFIRMED** — same IDs, different text |
| Antivenom dosing (exercise Q4) in examList | **ABSENT** — flagged as caution in topics.json |

### BIO3 Prioritized fix list

**High**
1. Fix duplicate exam IDs in `source-items.json` — renumber the "Other concepts" group to ex-i08..ex-i17 (or distinct prefix) so each exam item has a unique, stable ID.
2. Fix unit/symbol error in theory text: `ΔS ≈ -100 k_B ≈ -200 kJ/mol` should read `ΔS ≈ -100 k_B ≈ -200 J/(mol·K)` (or equivalent). Fix example `bio3-e-protein-structure-and-folding-2` where `k_B = 8.314 J/(mol·K)` is mislabeled (it's R).
3. Add antivenom dosing to the exam list — exercise Q4 is a complete quantitative problem (LD50, molar mass weighting, vial count) that deserves an exam-list bullet.

**Medium**
4. Unify practice-question and quiz-ID numbering — topics.json uses `bio3-q-*` IDs while source-items.json uses `BIO3-*` IDs; add a mapping table so coverage can be verified programmatically.
5. Add a formal glossary / key-words artifact — consolidate the `concepts[]` arrays into a per-topic glossary cross-referenced to formulaIds and examIds.
6. Clarify the peptide-yield formula convention — state explicitly whether `n` means couplings or residues in `bio3-f-protein-production-and-turnover-sp-peptide-yield`.

**Low**
7. Add quantitative practice to read-and-recall topics — misfolding/aggregation, protein machines/allostery, proteins-as-materials currently have no quiz items; consider adding at least one calculation each.
8. Verify all formula symbols are named + units defined — audit the formula definition files (not in parts/) for complete symbol/unit documentation.

---

## Module BIO4 — "Evolution"

**Path:** `src/bio4/` — `module.json`, `topics.json`, `source-items.json`, `parts/exam.json`, `parts/formulas-*.json` (10), `parts/examples-*.json` (10), `parts/theory-*.json` (10), `calculators/` (14 `.js`), `sims/` (4 `.js`). Slides under `docs/modules/_pages/bio4/batch-01-6.md`…`batch-06-6.md` only (batches 07 and 14 do not exist for bio4; `content.json` does not exist at bio4 level — bio4 uses per-topic JSON in `parts/`).

**Health: AMBER.** Content comprehensive, internally consistent in schema, well traced to slides and papers, but concrete cross-reference breaks (duplicate ID, orphaned calculators, unresolved exam-id mapping) and a large "never practised" long tail of formulas/exams.

### Formulas / equations
**Present:** All 30 formulas across the 10 topics (one formula file per topic: `parts/formulas-*.json`). Every formula carries LaTeX, variables (symbol/name/unit/description), `whenToUse`, `recognise` keywords, `rearrangements`, `assumptions`, `workedExample` (steps + answer), `commonMistakes`, `topicIds`.

**Well-formedness:** LaTeX consistent and parsable; variables named with units and descriptions; assumptions and rearrangements present on every formula. No unit/exponent errors found in the formulas read.

**Minor unit-label nit:** `virion-surface-area` lists `r` and `d` with unit `nm` but the formula `A = πd²` yields m² unless converted; the worked example converts `50 nm → 5×10⁻⁸ m` first. The `unit` field and the computation disagree by a scale factor — cosmetic, low risk.

**Never quantified / never practised:** The exam has exactly ONE computational item (Q1). Of 30 formulas, only `reading-frame`/mutation-effect backs Q1. The other ~29 formulas (incl. `hardy-weinberg`, `ec50-fold-shift`, `standing-biomass`, `gene-drive-transmission`, `methane-one-box-budget`, `ga-selection-mutation`, ...) are theory/reference only — none tied to an exam calculation.

### Theories / summaries
**Present:** All 10 theory files (`parts/theory-*.json`) comprehensive, well written, cite slide numbers and primary sources (Mora et al. 2011, Bar-On et al. 2018, Ceballos et al. 2015, Hammond et al. 2021, Mannar et al. 2022, JCVI-syn3.0, Nature 2025 AI phages, etc.).

**Complete & accurate vs exam list:** Coverage matches tiering (5 high / 4 medium / 1 low). Each page closes with a "What the examiner asks" note — good practice.

**Gaps vs BIO4 exam list:** `designing-biology-and-governance` (low priority) has zero exam-list questions; its material (GA, synthetic minimal genome, AI-designed phages, governance polls) is taught but not examined. `laboratory-evolution` is medium on a single question (Q12) yet bundles Dallinger, LTEE, directed evolution, ALE, fitness landscapes — a lot of surface for one question.

**Source traceability nit:** theory `sources` arrays cite `s-01.md` … `s-15.md`, but the published slide transcripts under `docs/modules/_pages/bio4/` are `batch-01-6.md` … `batch-06-6.md` (slides p-01 … p-36). The `s-XX` → `batch-XX` mapping is not documented anywhere, so theory→slide traceability is indirect.

### Glossary / key words
**Present:** Key terms bolded inline; every theory page ends with a "One-line takeaway" (`variant: key`) and a "Classic mistakes" (`variant: mistake`) block that function as mini-glossaries.

**Missing:** No dedicated glossary file. Definitions scattered across the 10 theory pages (LUCA, Baltimore groups, Hardy–Weinberg, gene drive, de-extinction, eutrophication, allele, gene pool, etc.). A student cannot look up a term in one place. Medium gap.

### Example questions
**Present:** All 10 example files (`parts/examples-*.json`), 3 per topic = 30 examples. Every example has `prompt`/`given`/`recognise`/`concepts`/`steps` (answer with math) /`answer`/`units`/`verification`/`commonMistakes`/`alternatives`/`topicIds`/`formulaIds`. Schema complete and examples tied to `formulaIds`/`topicIds`.

**Exam linkage:** `parts/exam.json` `questionTypes` maps each exam shape to specific `exampleIds` — strong traceability.

**Never practised:** `designing-biology-and-governance`'s 3 examples (GA selection/mutation, crossover design-space, minimal-genome DBT) correspond to 0 exam questions — never practised for the exam.

### Calculators / sims
**Present:** `calculators/` has 14 `.js` files; `sims/` has 4 `.js` files. All registered IDs verified:
Calculators: mutation-effect-calculator, gene-pool-and-selection-calculator, alignment-and-clock-calculator, needleman-wunsch-calculator, gwas-and-heritability-calculator, morphogen-gradient-calculator, ec50-fold-shift-calculator, standing-biomass-calculator, background-extinction-rate-calculator, methane-one-box-budget-calculator, generations-per-transfer-calculator, folding-free-energy-shift-calculator, ga-selection-mutation-calculator, gene-drive-transmission-calculator.
Sims: immune-escape-simulator, gene-drive-sweep-simulator, selection-search-simulator, planetary-pressure-simulator.

**Orphaned calculators (wiring gap):** `topics.json` `calculatorIds` references only 5 calculators: `mutation-effect-calculator`, `gene-pool-and-selection-calculator`, `gwas-and-heritability-calculator`, `alignment-and-clock-calculator`, `needleman-wunsch-calculator`. The other **9 calculators are orphaned** — no topic lists them in `calculatorIds`:
- `ec50-fold-shift-calculator` (viruses / Omicron escape, Q14/Q16) — viruses `calculatorIds: []`
- `standing-biomass-calculator`, `background-extinction-rate-calculator` (biodiversity, Q17) — `calculatorIds: []`
- `methane-one-box-budget-calculator` (agriculture, Q23) — `calculatorIds: []`
- `generations-per-transfer-calculator`, `folding-free-energy-shift-calculator` (laboratory evolution, Q12) — `calculatorIds: []`
- `gene-drive-transmission-calculator` (ecosystem engineering, Q18) — `calculatorIds: []`
- `ga-selection-mutation-calculator`, `morphogen-gradient-calculator` — unreferenced

All 4 sims ARE referenced by topics (no orphaned sims).

### Exam mapping
**Present:** `source-items.json` `examList` (sourceFile `BIO4_exam_questions.pdf`, date 21.9.2026): 24 numbered items (Q1 calc + Q2–Q24 qualitative) + group-1 exercise item. `topics.json` maps each topic to `examIds` and evidence text; `parts/exam.json` adds focus blocks, 7 question types, and 14 traps — an excellent exam-prep layer.

**Wrong / broken cross-reference (HIGH):** `source-items.json` uses ids `ex-i01`…`ex-i23` (plus a group-1 `ex-i01`), while `topics.json` `examIds` use the pattern `bio4-q-{topic}-{n}` (e.g. `bio4-q-mutation-and-genetic-code-1`). **No cross-reference table linking `bio4-q-*` to `ex-i-*`**, so a topic's `examIds` cannot be resolved to a source item. Broken linkage.

**Duplicate id (HIGH):** `ex-i01` appears twice in `source-items.json` — once in group 1 (exercise: genetic code) and once in group 2 (label "1.", sequence alignments → phylogenetic trees).

**Exam shape accuracy (verified):** Q1 is the only calculation; 23 of 24 qualitative; 3 derive-skill (Q2, Q11, Q14); 5 interpret-a-dataset (Q11, Q17, Q18, Q22, Q23); 17 explain-a-mechanism. No BIO4 exercise sheet exists (0 numbered exercise items) — noted in `module.json` `priorityNotes`; worked examples are bespoke for this module.

### Ease of use
**Scannable:** Consistent block structure on theory pages (`type`/`title`/`html`/`caption`) and uniform example schema; `commonMistakes`/`verification` on every example. Good.

**Never quantified / never practised gaps:** 29 of 30 formulas lack any exam calculation; `designing-biology-and-governance` (formulas, examples, sims) is never examined; 9 orphaned calculators are undiscoverable from topics. Main ease-of-use weaknesses — a learner can't tell what's examinable vs. reference-only.

### BIO4 Prioritized fix list

**High**
1. Renumber the duplicate `ex-i01` in `source-items.json` (group 1 vs group 2).
2. Add a cross-reference mapping `topics.json` `bio4-q-{topic}-{n}` → `source-items.json` `ex-i-{n}` so topic examIds resolve.
3. Wire the 9 orphaned calculators into `topics.json` `calculatorIds` (notably `ec50-fold-shift`→viruses, `standing-biomass`/`background-extinction-rate`→biodiversity, `methane-one-box-budget`→agriculture, `generations-per-transfer`/`folding-free-energy-shift`→laboratory-evolution, `gene-drive-transmission`→ecosystem-engineering, `ga-selection-mutation`→designing-biology-and-governance).

**Medium**
4. Add a dedicated glossary file (terms currently scattered inline across theory pages).
5. Mark the ~29 never-calculated formulas and the `designing-biology-and-governance` content as reference-only / non-examinable so learners don't over-prepare calculation (the exam is 23/24 qualitative).

**Low**
6. Document the `s-XX` → `batch-XX-6.md` slide-source mapping; confirm `batch-07`/`batch-14` are out of scope for bio4 (only 01–06 exist) and `content.json` is intentionally absent at bio4 level.

---

## Module BIO5 — "The role of microorganisms"

**Path:** `src/bio5/` — `module.json`, `topics.json`, `source-items.json`, parts JSON files; slides under `docs/modules/_pages/bio5/batch-XX-6.md` (14 batches). Related exam/exercise PDFs in Exams/ and Studoku/.

**Health: AMBER.** Strong calculation core (growth kinetics formulas/examples complete with units, rearrangements, assumptions, verification and mistake lists) and full content-level coverage of all 17 exam items and all 20 quiz items. But exam tracing is broken at the ID level (`bio5-q-*` vs `ex-i*`), symbol/unit completeness is unverified outside growth-kinetics and carbon-and-climate, there is no dedicated glossary, and the title slide still says "BIO6" on a BIO5 module.

### Formulas / equations
**Verified directly (growth-kinetics):** All three formulas (`bio5-f-growth-kinetics-exponential-growth`, `-generation-time`, `-two-point-growth-rate`) exemplary: every symbol named with unit and description, assumptions listed, rearrangements shown (`μ = (ln N − ln N₀)/(t−t₀)`, `N₀ = N·e^(−μ(t−t₀))`, `t = t₀ + ln(N/N₀)/μ`, log₁₀ form with 2.303), worked examples with steps + answer + verification + common mistakes. LaTeX valid (`\\`-escaped inside JSON strings). Units consistent (`h⁻¹` for μ, `h` for g/t, `cells/mL` for N; explicit warning to convert minutes to hours).

**Verified directly (carbon-and-climate):** Ocean acidification (`bio5-f-carbon-and-climate-ocean-acidification`), acrylic-acid pKa (`-acrylic-acid-pka`), methanisation stoichiometry (`-methanisation-stoichiometry`) all equally thorough, with units, rearrangements, assumptions, worked examples, common mistakes.

**Not directly re-verified:** microbial-taxonomy (`molecular-clock`, `sab-association`, `sequence-divergence`), microbial-metabolism (`redox-free-energy`, `atp-yield`, `overall-reactions`), microbial-planet (`shannon-diversity`, `binary-fission-doublings`, `chao1-richness`), omics (`average-gene-length`, `number-of-doublings`, `plate-count-anomaly`), biofilms (`diffusion-time`, `log-reduction`, `mic-corrosion-cell`), evolution (`mutation-supply`, `selection-on-resistance`, `kill-curve-and-persisters`), antibiotics (`log-reduction`, `resistance-lag`, `ks-condensation`), applications (`batch-growth-kinetics`, `generations-and-target-time`, `post-harvest-food-loss`).

**Specific gaps observed:**
- `bio5-f-biofilms-diffusion-time`: source slide p-39 (batch-07 read) displays `t ~ L²/D` but does **not name the symbols on the slide** — caption only says "Diffusion time scales with distance squared." If the formula JSON mirrors the slide, L and D may lack explicit units/descriptions.
- Calculator `topicIds` use short strings that match no topic `id`: shannon-diversity `topicIds: ['ecology']` (no topic `ecology`; under `microbial-planet`), average-gene-length `['genomes']` (under `omics-and-microbiomes`), ocean-acidification `['climate']` (under `carbon-and-climate`), methanisation `['metabolism']` (under `microbial-metabolism`), biofilms-log-reduction `['biofilms']` (matches). These `topicIds` are orphaned/ambiguous cross-references.
- `t = d/(2r)` and `S_AB = ΣN_ij N'_ij` appear in the summary's formula list but symbol naming/units could not be confirmed.

### Theories / summaries
**Present:** 10 topics in `topics.json` (growth-kinetics, microbial-taxonomy, microbial-metabolism, carbon-and-climate, microbial-planet, omics-and-microbiomes, biofilms, evolution-and-gene-transfer, antibiotics-and-resistance, applications-and-hazards), each with priority, summary, sources (slide files `s-01.md`…`s-14.md`), absorbs (slide headings), evidence, formulaIds/exampleIds/calculatorIds/simIds/examIds, prerequisites.

**Exam mapping (content level):** All 17 exam items (`ex-i01`…`ex-i17`) have a topic home:
- ex-i01 niche ubiquity → microbial-planet; ex-i02 three groups → microbial-taxonomy; ex-i03 proliferation → growth-kinetics; ex-i04 growth-rate calc → growth-kinetics; ex-i05 bacteria/archaea vs eukaryotes → microbial-taxonomy; ex-i06 ocean CO₂ uptake → carbon-and-climate; ex-i07 adverse effects → applications-and-hazards; ex-i08 biotech uses → applications-and-hazards; ex-i09 synthetic biology → applications-and-hazards; ex-i10 abundance → omics-and-microbiomes; ex-i11 functions → omics-and-microbiomes; ex-i12 rapid evolution → evolution-and-gene-transfer; ex-i13 heterogeneity advantage → evolution-and-gene-transfer; ex-i14 rRNA marker → microbial-taxonomy; ex-i15 biofilm advantage/disadvantage → biofilms; ex-i16 resistance origin → antibiotics-and-resistance; ex-i17 new-antibiotic discovery → antibiotics-and-resistance.

**Tension:** `module.json` "Not asked at all" excludes self-healing bio-concrete, industrial methanisation/Power-to-X, DMS–cloud–albedo beyond E6, iron fertilisation/glacial rock flour beyond E6, permafrost resistance, quantified extras — yet `topics.json` `absorbs` lists "Self-healing bio-concrete (MICC)" under biofilms and "Industrial microbial redox chemistry: CO2 to methane" under carbon-and-climate. These are flagged background, not revision targets, but their presence in `absorbs` while being "not asked at all" is mildly contradictory and could mislead a reviewee about priority.

**Gap flagged internally (good):** `priorityNotes` and `exam.json` traps both note E13 asks for the *advantage* of heterogeneity, which the slides "never state outright" — bet-hedging is the answer. This is a genuine "never taught/practised" gap the module already identifies.

### Glossary / key words
No `glossary.json` or equivalent exists in `parts/`. Terms defined inline: formula `variables[]` blocks carry name/unit/description; theory pages define terms in context (μ, g, DMS, MIC, bet-hedging, plate-count anomaly, etc.). No collected alphabetical glossary, no cross-topic term dedup (e.g. "log reduction" appears in biofilms formula, antibiotics formula, and two calculators — likely defined independently each time). A reviewee cannot jump to "all definitions" in one place.

### Example questions
**Verified (growth-kinetics):** 3 examples (`bio5-e-growth-kinetics-1` easy, `-2` medium, `-3` hard), each with prompt, givens, recognise, concepts, steps (with math), answer, units, verification (back-substitution/dimension check), commonMistakes, alternatives, topicIds + formulaIds. Fully tied to formulas and topics. This is the model every other topic should follow.

**Structure:** Every topic declares 3 examples (`bio5-e-*-1` to `-3`). Could not re-verify that all 27 carry verification + commonMistakes + units in this pass; growth-kinetics does, others assumed.

**Tie to exam/quiz:** Examples carry `topicIds` and `formulaIds` but **no `examIds` or `quizIds`**, so an example cannot be traced to which graded item it prepares for. `exam.json` `questionTypes` blocks do list `exampleIds` per question type (good reverse mapping), but examples don't point forward.

### Calculators / sims
**Calculators (14):** Directly verified #10 biofilms-log-reduction, #11 ocean-acidification, #12 methanisation-stoichiometry, #13 average-gene-length, #14 shannon-diversity — all register `{id, name, topic, topicIds, variables, constants, equations, examples, notes}` with valid JS, units on variables, worked examples, and notes. Calculator IDs referenced by topics: `calc-batch-growth` (growth-kinetics, applications-and-hazards), `calc-molecular-clock` (microbial-taxonomy, evolution-and-gene-transfer). Could not confirm these two exist among the 14 in this pass (session record says 14 files numbered 01-batch-growth through 14-shannon-diversity, so they likely do).

**Sims (4):** sim-biofilm-limits (biofilms), sim-resistance-kill (evolution-and-gene-transfer, antibiotics-and-resistance), sim-methane-budget (microbial-metabolism AND carbon-and-climate), sim-community-diversity (microbial-planet AND omics-and-microbiomes). Shared sims across two topics each is reasonable (methane budget and community diversity are genuinely cross-topic).

**Orphan check:** Topics with `calculatorIds: []`: microbial-metabolism, carbon-and-climate, microbial-planet, omics-and-microbiomes, biofilms, antibiotics-and-resistance — 6 of 10 topics have no calculator, fine for conceptual material but means the quantitative thread is concentrated in growth-kinetics/applications (batch growth) and molecular clock/taxonomy/evolution. No obviously orphaned calculator (no calculator id referenced by zero topics was found; the orphan issue is the `topicIds` strings, not calculator existence).

### Exam mapping
**The defect:** `topics.json` `examIds` use `bio5-q-*` format (`bio5-q-growth-kinetics-1` … `bio5-q-applications-and-hazards-4`, ~36 IDs across topics). `source-items.json` `examList` uses `ex-i*` format (`ex-i01`…`ex-i17`, 17 items). **These never cross-reference.** No mapping table from `bio5-q-*` to `ex-i*`, so automated coverage checking cannot work, and no topic can prove it covers its claimed exam items by ID.

**Content-level coverage:** All 17 exam items mapped to topics above; all 20 exercises (BIO5-01…BIO5-20) mapped across 7 questions in `source-items.json`. Exercises carry `quiz` arrays linking each part to DTU Learn items — good.

**Priorities align:** `priorityNotes` and `exam.json` `focus` both rate growth-kinetics, biofilms, antibiotic resistance, methane/climate as high (16 of 20 quiz items, 5 exam bullets E3/E4/E7/E15/E16). Consistent.

### Ease of use
**Good on calculation pages:** Growth-kinetics examples are scannable: given/steps/answer/verification/commonMistakes/units on every example. Easy to follow.

**Theory pages** follow the 77 lecture slides (`s-01.md`…`s-14.md` referenced), each keeping figures/numbers/citations with claims. batch-01 slides p-01…p-06 are clean typography with clear hierarchy.

**"Never quantified / never practised":** `module.json` explicitly lists quantified extras not asked (corrosion half-reactions, ¹⁴C dating of Yukon cores, PKS/NRPS module counts, GNPS statistics) as background. E13 heterogeneity advantage flagged as untaught. These are honestly called out, but a reviewee using the site as the sole source would not find bet-hedging stated anywhere. No "practise this exact calculation" label on non-growth quantitative topics (ocean acidification, methanisation, Shannon diversity, average gene length) — calculators exist but no topic points a practice block at them.

### Cross-check source-items.json vs topics.json
| | source-items.json | topics.json |
|---|---|---|
| Exam IDs | `ex-i01`…`ex-i17` | `bio5-q-*-1`…`-4` (~36) |
| Exercise IDs | `BIO5-01`…`BIO5-20` | referenced via `evidence` strings only (e.g. "B01-B06"), no `exerciseIds` field |
| Link mechanism | `quiz` arrays on exercise parts | none from topic → quiz item |

`topics.json` has no `exerciseIds` array at all, and its `examIds` (`bio5-q-*`) cannot join to `source-items.json` (`ex-i*`). The two files describe the same assessment but speak different ID languages. Also, topic `evidence` strings cite quiz items as "B01-B06" (short) while `source-items.json` uses "BIO5-01" — inconsistent abbreviation within the same module.

### Source documents reflected — YES, all three
- `BIO5-microbes-fall2026.pptx` (77 slides) → listed in `module.json` `sources`; theory `sources` cite `s-01.md`…`s-14.md` slide transcripts; batch slide reads (batch-01, batch-07, batch-14) confirm figure/equation/citation-level fidelity (e.g. Stewart & Franklin 2008, Rusconi et al. 2014, Christian et al. 2016 citations carried).
- `Exercises_BIO5_Microbiology_Autumn2026.pdf` → listed in `module.json` `sources`; reflected as `source-items.json` `exercises` with all 20 items (BIO5-01…BIO5-20) across 7 questions, each part linked to DTU Learn quiz IDs. Verbatim given values match (µ = ln2/g = 0.693/g, ln N = ln N₀ + µt, log N = log N₀ + µt/2.303, target 10⁹ cells/ml, ~9.9 h).
- `List of possible exam questions from microbiology on 27020.docx` → listed in `module.json` `sources`; reflected as `source-items.json` `examList` ex-i01…ex-i17.

All three source documents are reflected. The gap is not source reflection but the ID-level join between examList and topics.

### BIO5 Prioritized fix list

**High**
1. Fix the exam ID join: either rename `topics.json` `examIds` to `ex-i*` (matching `source-items.json`) or add a mapping table `bio5-q-* → ex-i*` so coverage can be checked automatically and each topic proves which exam bullets it covers. Without this, no exam-item is traceable from a topic by ID.
2. Add `exerciseIds` to topics (or a quiz→topic reverse index) so each topic can state which of BIO5-01…BIO5-20 it prepares, matching the `quiz` arrays already in `source-items.json`.
3. Close the E13 heterogeneity gap: the module itself flags that the slides never state the bet-hedging advantage outright. Add one taught line/worked point: heterogeneous populations retain persister subpopulations that regrow after stress, so the bulk average hides the tail. This is an exam-relevant answer currently missing from content.

**Medium**
4. Symbol/unit audit on the 8 unverified formula topics: confirm every formula variable has name + unit + description (especially `bio5-f-biofilms-diffusion-time` where slide p-39 doesn't name L and D, and `t = d/(2r)`, `S_AB = ΣN_ij N'_ij`).
5. Add a dedicated glossary (collected terms with definitions) so key words (μ, g, DMS, MIC, bet-hedging, plate-count anomaly, rRNA marker, MAG, GNPS) live in one place rather than scattered inline.
6. Fix calculator `topicIds` strings (`ecology`, `genomes`, `climate`) so they reference real topic IDs (`microbial-planet`, `omics-and-microbiomes`, `carbon-and-climate`) — currently they match no topic `id`.
7. Add `examIds`/`quizIds` to examples so each worked example points forward to the graded item(s) it prepares (currently examples only point backward via `topicIds`/`formulaIds`).
8. Add practice blocks to the quantitative non-growth topics (ocean acidification, methanisation, Shannon diversity, average gene length) so calculators have an associated "practise this" path.

**Low**
9. Title-slide inconsistency: batch-01 p-01 sub-heading reads "Bioengineering 27020. BIO6" while the module is BIO5. Correct to BIO5 (or flag it as a slide artefact; it was transcribed verbatim).
10. "Not asked at all" vs `absorbs` tension: either remove self-healing bio-concrete / industrial methanisation / Power-to-X from topic `absorbs` lists, or move them from "not asked at all" to "background, low priority" to remove the contradiction.
11. Unify quiz-item abbreviation: topic `evidence` uses "B01-B06"; `source-items.json` uses "BIO5-01". Pick one form module-wide.

---

## Module BIO6 — "AI and big data in biology"

**Path:** `src/bio6/` — `module.json`, `topics.json`, `source-items.json`, parts JSON files; slides under `docs/modules/_pages/bio6/batch-XX-6.md` (20 batches).

**Health: AMBER.** Complete structural coverage (all 9 topics have formulas, theory, worked examples, practice questions, calculators, and sims) with strong worked-example and practice depth, but carries substantive contradictions: broken cross-references between exam-list IDs and topic exam IDs, an unclipped hinge-loss equation in a calculator, an exam item (transfer learning) the slides never teach, and topic evidence fields that contradict their own examId lists. Nothing is broken, but the data layer is not internally consistent.

### Formulas / equations (10 formula part files + 14 calculators)
**Present:** All 10 formula files follow the same schema (id/name/priority/latex/variables/whenToUse/recognise/rearrangements/assumptions/workedExample/commonMistakes/topicIds). Variables carry symbol/name/unit/description; assumptions and rearrangements present; worked examples include verification and commonMistakes.

**Wrong (HIGH):** `bio6-f-ml-foundations-and-methods-soft-margin-svm` / `calculators/05-soft-margin-svm-calculator.js` line 22: the executable expression is `L = 1-y*f` with **no `max(0,·)` clipping**, despite the description and notes both stating `L = max(0, 1 − y·f)`. A functional margin of 2 would yield L = −1 instead of the correct 0. The calculator's own notes contradict its `expr` field.

The calculator's `topic` string reads `'Machine learning for biology'` while `topicIds` says `['ml-foundations-and-methods']` — cosmetic inconsistency.

**Missing:** No formula for transfer learning (exam item E9), which module.json admits is never taught in the slides. No formula for the pMHC binder excess ratio beyond what exists in de-novo-design (it is there: `bio6-f-de-novo-design-and-therapeutics-binder-excess-ratio`).

**Missing/wrong variables/units:** Most formulas do name units, but several calculators leave `unit: ''` for dimensionless quantities — acceptable but inconsistent with the formula files, which are more disciplined.

### Theories / summaries (10 theory part files)
**Present:** All 10 theory files use the shared block schema (p/quote/equation/list/table/figure/note/details) with key takeaways, classic mistakes, and "what the examiner asks." Completeness is good within each topic's scope.

**Gaps vs exam list:**
- E9 (transfer learning / fine-tuning for protein prediction) — module.json page 13 explicitly concedes: "The BIO6 slide text never mentions transfer learning, fine-tuning, pre-trained models, self-distillation or an initial model." This is the single largest taught-vs-exam gap.
- The quantum half of `quantum-computing-ethics-and-outlook` has zero exam-list coverage despite being medium priority; only the ethics half (E10, P14) is examined.

### Glossary / key words
**Missing:** There is no glossary section, no key-words field, and no vocabulary tiering anywhere in the topic JSON files. Topics have `summary` and `absorbs` but no enumerated glossary terms (e.g., "hinge loss," "GDT," "pLDDT," "PAE," "ᾱ_t," "soft margin," "k-fold," "one-hot encoding"). For an exam-prep site where 9 of 16 exam items are recall, this is a real findability gap.

### Example questions (10 example files, 30 examples total)
**Present:** All 30 examples follow a rigorous schema: id/category/title/difficulty/prompt/given/recognise/concepts/steps/answer/units/verification/commonMistakes/alternatives/topicIds/formulaIds. Each example has prompt + givens + steps + answer + verification + commonMistakes, and is tied to formulaIds and topicIds. The worked examples are genuinely strong — e.g., the SVM hinge-loss example (bio6-e-ml-foundations-and-methods-3) correctly computes `max(0, 1-yf)` with truncation at zero, directly contradicting the buggy calculator `expr`.

**Missing:** No example ties back to a specific Vevox poll number (P01–P14) despite the module framing polls as the interactive check layer. No example is marked as "from lecture slide p-NNN" consistently (some reference p-030/p-031/p-033 but this is sporadic).

### Calculators / sims (14 calculators, 4 sims)
**Present:** 14 calculator files register via `BIO.calculators.register({id, name, topic, topicIds, variables, equations, defaultTarget, examples, notes})`. 4 sims exist (overfitting-lab-sim, a375-kinetics-sim, quantum-circuit-sim, and one more). Calculator IDs are consistent internally.

**Orphaned / wrong references (topics.json → calculators) (HIGH):**
| Topic | Lists in `calculatorIds` | Actually belongs to | Issue |
|---|---|---|---|
| `ai-in-biology-framing` | genome-information-calculator, structure-score-calculator | genome-information → ai-in-biology-framing; structure-score → protein-structure-prediction | structure-score-calculator is cross-listed under the wrong topic |
| `omics-and-big-data` | genome-information-calculator | ai-in-biology-framing | wrong topic assignment |
| `diffusion-and-generative-models` | [] | forward-diffusion-calculator, reverse-diffusion-step-calculator exist | two orphaned calculators, not listed anywhere |
| `quantum-computing-ethics-and-outlook` | [] | circuit-success-probability-calculator exists | orphaned calculator |
| `neural-networks-for-biology` + `transformers-and-attention` | attention-calculator (both) | shared reference — may be intentional or duplicated | decide intent |

**Medium:** Decide whether attention-calculator should appear under two topics or one; document the intent.

### Exam mapping (source-items.json vs topics.json)
**Source-items.json:** 16 items, ex-q01 through ex-q16, sourced from `List_exam_questions_BIO5.pdf` (filename wrong — content is BIO6 AI). Module summary: 9 recall, 7 explanation, 2 taxonomy-comparison items; no arithmetic on the exam list itself.

**Topics.json:** Each topic lists `examIds` but they use the **bio6-q-*** format (practice-question IDs), **not** the ex-q01..ex-q16 format from source-items.json. There is **no machine-readable mapping** between source-items.json item IDs and topics.json examIds — you cannot verify coverage from the data alone.

**Coverage check (manual mapping):**
| Exam item | Content | Topic coverage |
|---|---|---|
| ex-q01 | AlphaFold breakthrough | protein-structure-prediction (E1) ✓ |
| ex-q02 | Proteomics data type | omics-and-big-data (E2) ✓ |
| ex-q03 | Neural nets for protein structure | protein-structure-prediction (E3) / neural-networks-for-biology ✓ |
| ex-q04 | Big data for PPI studies | omics-and-big-data (E4) ✓ |
| ex-q05 | Protein structure databases | protein-structure-prediction (E5) ✓ |
| ex-q06 | Protein folding challenge | protein-structure-prediction (E6) ✓ |
| ex-q07 | Sequence pattern recognition | neural-networks-for-biology (E7) ✓ |
| ex-q08 | AI/ML/DL relationship | ml-foundations-and-methods (E8) ✓ |
| ex-q09 | Transfer learning advantage | **NOT taught in slides** (module.json admits gap) ✗ |
| ex-q10 | Dataset bias pitfall | quantum-computing-ethics-and-outlook (E10) ✓ |
| ex-q11 | Supervised/unsupervised/RL | ml-foundations-and-methods (E11) ✓ |
| ex-q12 | Neural networks in ML | ml-foundations-and-methods / neural-networks-for-biology (E12) ✓ |
| ex-q13 | Overfitting | model-training-and-validation (E13) ✓ |
| ex-q14 | Train/val/test split | model-training-and-validation (E14) ✓ |
| ex-q15 | Attention in Transformers | transformers-and-attention (E15) ✓ |
| ex-q16 | Denoising diffusion | diffusion-and-generative-models (E16) ✓ |

**Findings:**
1. **15 of 16 exam items are conceptually covered.** Only ex-q09 (transfer learning) lacks any teaching source.
2. **No ID-level mapping exists** between ex-q01..ex-q16 and topic examIds — the two ID namespaces are disjoint.
3. **Contradiction:** `ai-in-biology-framing` evidence field says "no exam-list item" yet lists 4 examIds (bio6-q-ai-in-biology-framing-1 through -4). Its priority is "medium" justified by "no exam-list item," which is factually wrong given its own examIds list.
4. **Contradiction:** `diffusion-and-generative-models` evidence says "exam-analysis lists RFdiffusion and de novo design as zero coverage" yet its own examIds list 4 items and ex-q16 maps to it.

### Ease of use / scannability
**Present:** Each topic has `evidence`, `formulaIds`, `exampleIds`, `calculatorIds`, `simIds`, `examIds`, `priority`, `absorbs`. Practice questions have difficulty tags (easy/medium/hard) and type tags (Calculation/Interpretation/Derivation/Explanation/Estimation). Examples and practice both include verification steps and commonMistakes.

**Gaps:**
- **"Never quantified" / "never practised":** No topic or formula is flagged as never numerically practised or never quantified. The module summary notes the exam never asks for arithmetic, yet the site is heavy on calculation — students cannot tell what will actually be examined numerically vs. conceptually.
- **No glossary** (see section C).
- **No difficulty progression** across topics; priorities are topic-level only.
- **No "exam weight" indicator** per topic (priority is high/medium/low but not tied to item counts in a scannable way).
- **Poll results:** Vevox session 118-309-615 has 14 polls, but the theory pages flag "where a poll result never rendered" — no indication of which polls failed to render or what the placeholder values are.

### BIO6 Prioritized fix list

**High**
1. Fix soft-margin hinge-loss `expr` in `calculators/05-soft-margin-svm-calculator.js`: change `L = 1-y*f` to `L = max(0, 1-y*f)`.
2. Fix `calculatorIds` in `topics.json` — remove misassigned calculators (structure-score-calculator from ai-in-biology-framing, genome-information-calculator from omics-and-big-data), add orphaned calculators (two diffusion calculators → diffusion-and-generative-models, circuit-success-probability-calculator → quantum-computing-ethics-and-outlook).
3. Add exam-list ID mapping — connect ex-q01..ex-q16 to topic examIds (or add `examListIds` per topic) so coverage is machine-checkable.
4. Fix `ai-in-biology-framing` evidence text — it contradicts its own 4 examIds.
5. Address E9 (transfer learning) — either add teaching content or clearly mark it as exam-list-only with no slide source.

**Medium**
6. Add per-topic glossary / key-words — critical since 9 of 16 exam items are recall.
7. Add `neverQuantified` / `neverPractised` flags — separate compute-heavy from recall-heavy content.
8. Add transfer-learning theory block — E9 is on the exam list but never taught.
9. Clarify poll rendering status — mark which Vevox polls failed to render so students don't study placeholder data.

**Low**
10. Fix filename `List_exam_questions_BIO5.pdf` → BIO6 (or keep with an explicit note).
11. Add poll/slide references to example metadata — tie examples to P01–P14 and slide page numbers.
12. Standardize `unit` fields in calculators — several leave `unit: ''` for dimensionless quantities.

---

# Part 3 — Cross-module inconsistencies summary

1. **Exam-ID namespace split:** `source-items.json` uses `ex-i*`/`ex-q*`; `topics.json` uses `bioX-q-*`. No mapping table connects them (all six modules).
2. **Duplicate exam IDs:** `ex-i01..ex-i07` reused across two groups with different text (BIO1–BIO5). BIO6 uses `ex-q01..ex-q16` (no duplicates) but still no join to `topics.json`.
3. **Evidence vs. examIds contradiction:** e.g. BIO2 `applied-biotech` evidence claims "no exam-list item" but lists 3 examIds; BIO4 `designing-biology-and-governance` low priority with zero exam items but carries phantom examIds; BIO6 `ai-in-biology-framing` evidence claims "no exam-list item" but lists 4 examIds; BIO6 `diffusion-and-generative-models` evidence claims "zero coverage" but lists 4 examIds and maps to ex-q16.
4. **Calculator cross-references:** orphaned or misassigned calculator/sim references in BIO1, BIO2, BIO4, BIO5, BIO6. BIO3 is clean (no orphans).
5. **Filename mismatch:** BIO6 `List_exam_questions_BIO5.pdf` contains BIO6 AI content (noted in module.json but not fixed). BIO5 title slide prints "BIO6" on the BIO5 module.
6. **No glossary in any module.**
7. **No forward traceability from examples to exam items in most modules.**

---

# Part 4 — Recommended implementation order

If an agent is working through this, I suggest this order to minimize rework and maximize impact:

**Phase 1 — High-impact, low-risk data fixes (all modules, do in parallel per module):**
1. Fix duplicate `ex-i01..ex-i07` IDs (BIO1–BIO5).
2. Add exam-ID mapping table (`bioX-q-*` → `ex-i*`/`ex-q*`) per module.
3. Remove phantom exam IDs from zero-exam topics.
4. Fix calculator/sim orphan and misassignment references (BIO1, BIO2, BIO4, BIO5, BIO6).
5. Fix the mark-costing substantive errors: BIO1 Poiseuille `d²`; BIO3 entropy units + `k_B`/`R` label; BIO6 hinge-loss `max(0,·)`; BIO5 title slide BIO6→BIO5.

**Phase 2 — Content gaps (per module):**
6. Add missing worked examples for quantitative exercise items (BIO1 Q1–Q4; BIO2 never-practised topics; BIO3 antivenom Q4; BIO5 E13 bet-hedging; BIO6 E9 transfer learning note/block).
7. Add per-module glossary files.
8. Add forward `examIds`/`quizIds` to examples.

**Phase 3 — Polish (per module):**
9. Symbol/unit audit on unverified formula topics.
10. `neverQuantified`/`neverPractised` flags.
11. Reconcile `module.json` vs `topics.json` priority contradictions.
12. Document `s-XX` → `batch-XX` slide-source mapping (BIO4).

After each module's changes, run `npm run validate` and `npm run check:content` from the repo root, then commit that module before moving to the next.

---

**End of report.** Total distinct fix items: ~40 High/Medium across six modules, plus 7 cross-module systemic patterns. Nothing in the repo has been edited yet; this report is the complete input for the fix phase.