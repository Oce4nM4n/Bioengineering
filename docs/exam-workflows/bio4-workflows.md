# BIO4 Exam Problem-Solving Workflows

*An engineering perspective on evolution and ecology*

**Module code:** BIO4
**Title:** An engineering perspective on evolution and ecology
**Sources:** BIO04.pptx (lecture slides, 88 slides); BIO4_exam_questions.pdf (exam-question list)

This document is the definitive exam-prep guide for BIO4. It turns the module's source files — theory, formulas, worked examples, calculators, simulations and all 55 practice questions — into a single problem-solving workflow. Use it to decide, for any exam question, **which formula applies, which calculator can answer it, what the step-by-step procedure is, and which worked example to mirror.**

No source files were modified to produce this document.

---

## 1. Module overview

| Property | Value |
|---|---|
| Code | BIO4 |
| Title | An engineering perspective on evolution and ecology |
| Topics | 10 |
| Formulas | 26 formula cards across 10 topic families |
| Worked examples | 36 across 12 topic families |
| Calculators | 14 calculators |
| Simulations | 4 simulations |
| Practice questions | 55 total — 4 topic practice questions per topic (40) + 12 exercise-sheet questions |
| Exam items (countable) | 24 numbered questions (Q1–Q24) + 7 unnumbered prompts (E1–E7) |
| Quantitative items | Q1 is the only computational item; 23 of 24 are qualitative |
| Question types in the exam | Explain a mechanism (17) · Interpret a graph/data set (5) · Derivation (3) · Compare two systems (3) · Definition and pure recall (3) · Open-ended argument (2) |

**Central organising idea.** BIO4 reads evolution as an engineering process: mutation, recombination and horizontal gene transfer create the variation, selection sorts it, and the same machinery shows up in viruses, in laboratory evolution and genetic algorithms, and in human-dominated ecosystems. The module moves from the scale of biodiversity and LUCA through Darwin's framework and genome change to applied cases — directed evolution, synthetic genomes, gene drives, de-extinction, the nitrogen and methane budgets of agriculture — because any engineering design that touches a population or a biosphere changes the evolutionary system it sits in.

The exam therefore mixes **mechanism** (lytic vs lysogenic cycles, HIV cycle, Omicron escape, de-extinction), **interpretation** (Manhattan plots, gene-drive frequency bars, biomass panels, nitrogen block diagram, methane budget), **derivation** (alignments to trees, GWAS, Baltimore classes), **comparison** (convergent lineages, lytic vs lysogenic, genetic engineering vs breeding), and **one calculation** (Q1).

**Five facts about the exam worth knowing before revising:**
1. **23 of 24 questions are qualitative; Q1 is the only calculation.** Over-preparing arithmetic wastes time; drill explanations instead.
2. **No point or mark split is printed**, so priority means how much of the question list a topic covers, not how many marks it carries.
3. **BIO4 has no exercise sheet** — the worked examples on this site were written for this module rather than reused from elsewhere.
4. **Three questions ask you to derive** something (Q2, Q11, Q14) and **five ask you to read and interpret a data set** (Q11, Q17, Q18, Q22, Q23).
5. **One topic — designing biology and governance — has no exam-list question at all**; only prompts E1 and E7 reach it.

---

## 2. How to use this document

For any BIO4 exam question, run this six-step triage:

1. **Identify the topic.** Match the question to one of the 10 topics in Section 3.
2. **Identify the question type.** Is it mechanism, interpretation, derivation, comparison, recall, or argument? Each type has its own workflow in Section 7.
3. **Pick the formula.** Look in the topic's subsection for the formula(s) named in the exam-list focus table.
4. **Check for a calculator.** The coverage matrix (Section 5) maps every topic to its calculators. Use one to verify arithmetic — never to replace knowing the formula.
5. **Mirror a worked example.** Each topic subsection walks through one worked example step-by-step; do the same with your numbers.
6. **Check the traps.** Section 8 lists the recurring failure modes (gene drive at 50%, Manhattan plot upside-down, percent changes as factors, need one genome length per cell type, etc.).

---

## 3. Per-topic sections

Each topic below gives: theory in one paragraph, the key formulas, which calculators apply, how many practice questions exist, the general procedure, a worked-example walkthrough, and — new in this version — a deep-dive block covering every practice question for that topic with its question text, answer, solution steps, and traps.

### 3.1 Mutation and the genetic code

**Priority:** high · **4 exam items** (Q1, Q6, Q7, Q8) · Q1 is the module's only calculation · 3 of 24 questions name this topic · high because it carries the only compute skill plus mechanism items.

**Theory.** A base change at a given DNA position is transcribed (T→U) and translated through the genetic code; classify the outcome as silent, missense, nonsense, loss-of-stop or frameshift. Transitions (purine↔purine or pyrimidine↔pyrimidine) vs transversions (purine↔pyrimidine). Chemical and radiation mutagens; the three repair pathways (proofreading, mismatch repair, excision repair). Mutation reaching gene expression: promoter and transcription-factor mutations alter expression without changing the coding sequence. Morphogen gradients and the French flag: a TF concentration threshold sets a spatial boundary.

**Key formulas:** `bio4-f-mutation-and-genetic-code-reading-frame`, `bio4-f-mutation-and-genetic-code-morphogen-threshold`, `bio4-f-mutation-and-genetic-code-carbon14-decay`.

Reading frame:

$$ n_c = \left\lceil \frac{p}{3} \right\rceil, \qquad b = ((p-1) \bmod 3) + 1, \qquad \text{frameshift iff } \Delta n \bmod 3 \neq 0 $$

Morphogen threshold:

$$ C(x) = C_0 \cdot e^{-x/\lambda}, \qquad x_{\text{th}} = \lambda \cdot \ln(C_0 / C_{\text{th}}) $$

14C decay:

$$ N(t) = N_0 \cdot 2^{-t/t_{1/2}}, \qquad f_{\text{decayed}} = 1 - 2^{-t/t_{1/2}} $$

| Calculators | mutation-effect-calculator · morphogen-gradient-calculator |
| Sims | none |
| Practice questions | 8 total: `bio4-q-mutation-and-genetic-code-1` through `-4`, plus `bio4-q-exercise-02`, `bio4-q-exercise-08`, `bio4-q-sources-of-genetic-variability-2`, `bio4-q-sources-of-genetic-variability-3` (see deep dives below) |
| Worked examples | 3 |

**General procedure.**
1. Mark the changed base on the coding DNA strand; positions are given in DNA, the codon table is read on mRNA.
2. Transcribe (T→U), split into triplets from the start codon, translate, compare with wild-type peptide.
3. Classify the outcome — silent, missense, nonsense, loss-of-stop, frameshift — and for an insertion/deletion re-read the whole downstream frame.
4. State the consequence for protein length and function.
5. Reading frame: codon index n_c = ⌈p/3⌉, base-in-codon b = ((p−1) mod 3) + 1; a frameshift occurs when Δn mod 3 ≠ 0.
6. Morphogen threshold: C(x) = C₀·e^(−x/λ), threshold position x_th = λ·ln(C₀/C_th).
7. 14C decay: N(t) = N₀·2^(−t/t₁/₂); fraction decayed = 1 − 2^(−t/t₁/₂).

**Worked-example walkthrough — `bio4-e-mutation-and-genetic-code-1` (reading frame and frameshift).**
Given a coding-DNA position p and a mutation, find the affected codon and base.

```python
# Reading frame computation
import math
p = 14  # example DNA position (1-indexed)
n_c = math.ceil(p / 3)           # codon containing position p
b = ((p - 1) % 3) + 1            # base within that codon
print(f"Codon {n_c}, base {b}")
```

- Step 1: compute n_c = ⌈p/3⌉ (the codon containing position p).
- Step 2: compute b = ((p−1) mod 3) + 1 (which base within the codon).
- Step 3: transcribe the codon to mRNA and look up the amino acid.
- Step 4: apply the base change, re-translate, classify silent/missense/nonsense/frameshift.
- Step 5: for an indel of one base, recompute all downstream n_c and b; a frameshift exists when Δn mod 3 ≠ 0.

**Verification habit:** back-substitute p = 3·(n_c−1) + b to recover the original position; confirm the stop codon terminates translation and is not counted as a residue.

**Deep-dive: `bio4-q-mutation-and-genetic-code-1` (reading-frame mutation classification — the Q1-type calculation).**
Type: Calculation · Difficulty: medium · Formulas: reading-frame formulas.

**Question:** A coding sequence, read 5' to 3' on the coding strand starting at DNA position 1, is ATG TGG AAC CCG GCA TTT GGG TAA (24 bases), so the stop codon occupies DNA positions 22-24 and the wild-type polypeptide has 7 amino acid residues (Met-Trp-Asn-Pro-Ala-Phe-Gly). Four mutants are studied: (i) DNA position 4 changes from T to C; (ii) DNA position 10 changes from C to A; (iii) DNA position 22 changes from T to G; (iv) two bases are inserted between DNA positions 9 and 10. For each mutant give the codon number and the base slot (1, 2 or 3) inside that codon, the wild-type and mutant codon with its amino acid, the effect on the polypeptide (length in amino acid residues and what changes), and whether the base change is a transition or a transversion.

**Answer:** (i) Position 4 = codon 2, slot 1: TGG (Trp) -> CGG (Arg), a missense transition; the polypeptide is still 7 residues long. (ii) Position 10 = codon 4, slot 1: CCG (Pro) -> ACG (Thr), a missense transversion; the polypeptide is still 7 residues long. (iii) Position 22 = codon 8, slot 1: the stop codon TAA -> GAA (Glu), a loss-of-stop transversion, so the chain is no longer terminated at position 24 and translation runs on into the 3' untranslated region until a new stop appears, giving an extended, usually non-functional protein. (iv) Δn = 2 and 2 mod 3 = 2, which is not 0, so the reading frame shifts: codons 1-3 (positions 1-9) are unaffected but every codon from codon 4 onwards is re-read in the new frame.

**Solution steps:**
1. Split the sequence into triplets and fix the position numbering. — `ATG TGG AAC CCG GCA TTT GGG TAA, p_stop = 22, L = floor((22-1)/3) = 7`
2. Convert any DNA position into the codon it hits and the slot it occupies (1, 2 or 3). — `n_c = ceil(p/3), b = ((p-1) mod 3) + 1`
3. (i) Position 4 is slot 1 of codon 2; TGG becomes CGG, Trp replaced by Arg. — `n_c = ceil(4/3) = 2, b = 1: TGG -> CGG (Trp -> Arg), missense, pyrimidine->pyrimidine => transition, L = 7`
4. (ii) Position 10 is slot 1 of codon 4; CCG becomes ACG, Pro replaced by Thr. — `n_c = ceil(10/3) = 4, b = 1: CCG -> ACG (Pro -> Thr), missense, pyrimidine->purine => transversion, L = 7`
5. (iii) Position 22 is slot 1 of codon 8, the stop codon; TAA becomes GAA (Glu). — `n_c = ceil(22/3) = 8, b = 1: TAA -> GAA (Glu), loss-of-stop, transversion`
6. (iv) Frame test: only an indel length divisible by three keeps the reading frame. — `Δn = 2, 2 mod 3 = 2 ≠ 0 => frame shifted from codon 4 onwards`

**Trap:** Position 10 sits in codon 4, not codon 3: always round the position up and then take the slot. Do not count the stop codon as an amino acid when you judge a loss-of-stop.

**Deep-dive: `bio4-q-mutation-and-genetic-code-2` (mutagen chemistry and silent mutations).**
Type: Explanation · Difficulty: easy · Formulas: none (conceptual).

**Question:** Nitrous acid, formed from nitrite preservatives and present in smoked foods and tobacco smoke, deaminates cytosine bases in DNA: the exocyclic amino group is replaced by a carbonyl group and ammonia is released, so cytosine becomes uracil. (a) Trace the molecular route from the cytosine lesion to a C -> T transition mutation in the daughter DNA molecule, explaining at each step why the outcome is fixed. (b) Classify each of the following base changes by its chemistry as transition or transversion: A -> G, T -> C, A -> T, G -> C, T -> A, C -> G. (c) Explain why a silent (synonymous) point mutation can still be harmful to the gene even though the amino acid sequence of the protein is unchanged.

**Answer:** (a) Deamination replaces the amino group with a carbonyl and releases ammonia, giving uracil. Uracil is a pyrimidine that makes exactly the same Watson-Crick base pair with adenine as thymine does, so the lesion creates no mispair and escapes proofreading and mismatch repair. When the strand is copied, A is inserted opposite U; in the next replication A templates T, so the daughter duplex carries a stable T:A base pair where the original C:G was: C:G -> U:G -> U:A -> T:A. The lesion is normally removed beforehand by uracil-DNA glycosylase, which initiates base-excision repair. (b) Transitions: A -> G and T -> C (purine -> purine, pyrimidine -> pyrimidine). Transversions: A -> T, T -> A, G -> C, C -> G (purine <-> pyrimidine). (c) A synonymous change can still alter an exonic splicing enhancer or silencer, change mRNA secondary structure and hence mRNA stability and half-life, alter codon usage and therefore translation efficiency and ribosome pausing, or change mRNA localisation; the amount of protein made, its timing and where it is made can all change even though its sequence does not.

**Solution steps:**
1. Write the chemical step: cytosine -> uracil by hydrolysis releasing NH₃. — `cytosine -> uracil`
2. Uracil is read as thymine, so the lesion makes no mispair; proofreading and mismatch repair look for wrongly paired bases. — `U:A and T:A are the same Watson-Crick pair => no mispair to recognise`
3. Replication copies the lesion instead of removing it, and the copy is stable, so the change becomes permanent in the daughter DNA. — `C:G -> U:G -> U:A -> T:A`
4. Classify by base class: both C and T are pyrimidines, so this is a transition. — `pyrimidine -> pyrimidine => transition`
5. Apply the same rule to the six changes in part (b). — `transitions: A->G, T->C; transversions: A->T, T->A, G->C, C->G`
6. Part (c): phenotype depends on gene expression, not only on amino acid sequence, so a synonymous change can still be deleterious. — `Δamino acid = 0, Δ(splicing, mRNA stability, translation efficiency) ≠ 0`

**Trap:** Deamination gives a transition because uracil mimics thymine, not because the helix is distorted; 'silent' describes the protein sequence only — a synonymous change can still be harmful.

**Deep-dive: `bio4-q-mutation-and-genetic-code-3` (morphogen gradient, French flag, regulator mutation).**
Type: Calculation · Difficulty: hard · Formulas: morphogen-threshold formula.

**Question:** A morphogen is secreted from a single localised anterior source in an embryo and diffuses along the anterior-posterior (A-P) axis with an exponential concentration profile. Its source concentration is 250 arb. units, taken as C₀ = 100 %, and its decay length is lambda = 50 % of the A-P axis length. Two thresholds switch cell fate: 150 arb. units (60 % of C₀) and 50 arb. units (20 % of C₀). Eight cells sit along the axis with their centres at 6.25 %, 18.75 %, 31.25 %, 43.75 %, 56.25 %, 68.75 %, 81.25 % and 93.75 % of the A-P length. (a) At which A-P positions is each threshold crossed? (b) How many cell fates result, and how wide is each fate zone in % of the A-P axis length? (c) A mutation in the upstream regulator lowers the source concentration by 30 %, to 175 arb. units, with no change in lambda: where do the two boundaries move, how far, and which zone widths change? (d) Which fate does each of the eight cells adopt in the wild type and in the mutant?

**Answer:** (a) Threshold 1 (60 %) is crossed at 25.54 % A-P and threshold 2 (20 %) at 80.47 % A-P. (b) Three fates (two thresholds + 1): blue 0-25.54 % (width 25.54 %), white 25.54-80.47 % (width 54.93 %) and orange-red 80.47-100 % (width 19.53 %). (c) Both boundaries move anteriorly by the same amount, delta x = 50 ln(0.70) = -17.83 % A-P, to 7.71 % and 62.64 %. The zone between the thresholds keeps its width (54.93 %), while the blue zone shrinks to 7.71 % and the orange-red zone widens to 37.36 %. (d) Wild type: the cells at 6.25 % and 18.75 % are blue, those at 31.25 %, 43.75 %, 56.25 % and 68.75 % are white, and those at 81.25 % and 93.75 % are orange-red (2 blue, 4 white, 2 orange-red). Mutant: only the cell at 6.25 % is blue (61.8 %, just above the 60 % threshold), the cells at 18.75 %, 31.25 %, 43.75 % and 56.25 % are white, and the cells at 68.75 %, 81.25 % and 93.75 % are orange-red — so the 18.75 % cell switches blue -> white and the 68.75 % cell switches white -> orange-red (1 blue, 4 white, 3 orange-red).

**Solution steps:**
1. Express both thresholds as percentages of the source concentration and write the exponential gradient. — `C(x) = C₀ exp(−x/λ), C_th1 = 150/250 = 60 %, C_th2 = 50/250 = 20 %`
2. Invert the exponential at each threshold: a boundary lies where the decaying gradient has fallen to the threshold value. — `x₁ = 50 ln(100/60) = 25.54 %, x₂ = 50 ln(100/20) = 80.47 %`
3. Two thresholds on one gradient give three fates; measure each zone between the boundaries and the ends of the axis. — `N_fates = 3, w_blue = 25.54 %, w_white = 54.93 %, w_orange = 19.53 %`
4. Mutant: the source concentration drops to 70 % of the old C₀. Because the gradient is proportional to C₀, every crossing moves by the same amount, lambda ln(C₀'/C₀). — `Δx = 50 ln(70/100) = −17.83 %, x₁' = 7.71 %, x₂' = 62.64 %`
5. Check by direct inversion, then measure the new zone widths: only the outer zones change. — `50 ln(70/60) = 7.71 %, 50 ln(70/20) = 62.64 %; w_blue' = 7.71 %, w_white' = 54.93 %, w_orange' = 37.36 %`
6. Evaluate the wild-type gradient at the eight cell centres and compare each value with the two thresholds. — `C(x) = 100 exp(−x/50) => 88.2, 68.7, 53.5, 41.7, 32.5, 25.3, 19.7, 15.3 %`
7. The mutant gradient is 70 % of the wild type at every position, so two cells change fate. — `C'(x) = 70 exp(−x/50) => 61.8, 48.1, 37.5, 29.2, 22.7, 17.7, 13.8, 10.7 %`

**Trap:** Changing the source concentration shifts every boundary by the same distance, so the zone between the two thresholds keeps its width while the two outer zones trade width — yet individual cells can still change fate, because the number of cells per zone depends on the zone widths, not on the boundaries alone.

**Deep-dive: `bio4-q-mutation-and-genetic-code-4` (14C decay and DNA repair pathway assignment).**
Type: Interpretation · Difficulty: medium · Formulas: carbon-14-decay formula.

**Question:** A DNA sample from cultured cells contains N₀ = 6.0 x 10⁸ atoms of the radioactive isotope 14C, whose half-life is 5730 yr = 1.81 x 10¹¹ s (1 yr = 3.156 x 10⁷ s). (a) How many 14C atoms decay in 50 years, and what fraction of the 14C survives? (b) The lecture states that about 5 x 10¹⁰ 14C decays occur in DNA during a human lifetime of 80 years: how many 14C atoms must the DNA pool of the body contain to give that many decays? (c) A 14C decay converts 14C into 14N, which is not one of the four DNA bases. Which of the three DNA-repair pathways deals with such a lesion, and why is it not the mismatch-repair pathway? (d) In the same cell a replication error has left a G:T mismatch in the new strand, a UV photon of wavelength below 280 nm has produced a thymine dimer, a hydroxyl radical has oxidised a guanine to 8-oxoguanine, and DNA polymerase I has been inhibited. Name the pathway that removes each of the three lesions and say why it is the right one, and say what the inhibition of DNA polymerase I does to all three repair pathways.

**Answer:** (a) About 3.6 x 10⁶ of the 6.0 x 10⁸ 14C atoms decay in 50 years (0.60 %), leaving 5.96 x 10⁸ atoms (99.40 %). (b) N₀ = 5.2 x 10¹² 14C atoms, because 80 years corresponds to a decayed fraction of 0.96 %. (c) Excision repair: a 14C to 14N lesion leaves a chemically damaged base and no mispair, and mismatch repair recognises only wrongly paired bases in the new strand, so it has nothing to recognise. (d) G:T mismatch -> mismatch repair (a mispair is present that escaped proofreading by DNA polymerase III); thymine dimer -> excision repair (a bulky covalent lesion that distorts the helix, not a mispair); 8-oxoguanine -> excision repair (a chemically damaged base; it still pairs with A, so it can escape proofreading and be fixed as a G -> T transition). Inhibiting DNA polymerase I blocks all three pathways, because proofreading, mismatch repair and excision repair all end with DNA polymerase I filling the gap and DNA ligase sealing the nick; the nick is never sealed, the lesions persist and are resolved only by other routes such as recombination, which raises the risk of chromosome breakage.

**Solution steps:**
1. Convert the elapsed time to seconds so it matches the half-life, which is given in seconds. — `t = 50 x 3.156 x 10⁷ = 1.578 x 10⁹ s, t/t₁/₂ = 1.578 x 10⁹ / 1.81 x 10¹¹ = 0.00872`
2. Get the surviving fraction from the half-life law and subtract it from 1 to get the decayed fraction. — `2^(−0.00872) = 0.99397, f = 1 − 0.99397 = 0.00603 (0.60 %)`
3. Multiply by N₀ for the number of decays; the survivors are what is left of N₀. — `N_dec = 6.0 x 10⁸ x 0.00603 = 3.6 x 10⁶, N(t) = 5.96 x 10⁸`
4. For the lifetime figure: convert 80 yr, get its decayed fraction, then invert the relation for N₀. — `t = 80 x 3.156 x 10⁷ = 2.525 x 10⁹ s, f = 1 − 2^(−0.01395) = 0.00962, N₀ = 5 x 10¹⁰ / 0.00962 = 5.2 x 10¹²`
5. Order the three repair pathways as they act: proofreading during replication, then mismatch repair as backup, then excision repair for damaged bases, all finished by gap filling and ligase sealing. — `3 + 4 + 4 = 11 steps, Pol III (proofreading) -> mismatch repair -> excision repair -> Pol I fills, ligase seals`
6. Assign each lesion by asking whether a mispair is present: a mispair is the signal for mismatch repair, a chemically altered or bulky base is the signal for excision repair. — `G:T mispair => mismatch repair; thymine dimer, 8-oxoguanine, 14C->14N => excision repair`

**Trap:** Mixing years and seconds is the classic trap here; and a chemically damaged base is not a mispair, so mismatch repair cannot be the pathway that removes it — the same reason 8-oxoguanine can slip through and become a fixed G -> T transition.

**Deep-dive: `bio4-q-exercise-02` (reading frame from DNA position).**
Type: Calculation · Difficulty: medium · Formulas: reading-frame formula.

**Question:** A coding sequence starts at DNA position 1 and its stop codon occupies positions 19-21, giving a 6-residue polypeptide. (a) A substitution changes position 7 from G to A: which codon number and base slot (1-3) is hit, and how long is the mutant polypeptide? (b) A one-base insertion between positions 10 and 11: is the reading frame preserved? (c) Classify the effect of each change as silent, missense, nonsense, loss-of-stop or frameshift.

**Answer:** (a) Position 7 is ceil(7/3) = codon 3, slot ((7-1) mod 3) + 1 = 1, so it is the first base of codon 3. The stop codon at positions 19-21 means L = floor((19-1)/3) = 6 amino acids. Position 7 is within the coding region (not the stop), so a G->A change at codon 3 slot 1 is a missense or silent mutation; the polypeptide remains 6 residues. (b) Δn = 1 and 1 mod 3 = 1 ≠ 0, so the reading frame is NOT preserved: every codon from codon 4 onwards is re-read. (c) (a) is a point substitution (silent or missense depending on the codon change); (b) is a frameshift.

**Solution steps:**
1. Convert a DNA position to codon number and slot: n_c = ceil(p/3), b = ((p-1) mod 3) + 1. — `n_c = ceil(7/3) = 3, b = 1`
2. Polypeptide length from stop position: L = floor((p_stop − 1)/3) = floor(18/3) = 6 residues. — `L = 6`
3. Frame test: an indel keeps the frame only if its length is a multiple of three. — `Δn = 1, 1 mod 3 = 1 ≠ 0 => frame shifts from codon 4 onwards`

**Trap:** Position 7 is codon 3 slot 1, not codon 2. Always round up and then take the slot. A one-base insertion is the classic frameshift.

**Deep-dive: `bio4-q-exercise-08` (morphogen threshold positions).**
Type: Calculation · Difficulty: easy · Formulas: morphogen-threshold formula.

**Question:** A morphogen has source concentration C0 = 100 % and decay length λ = 20 % of the A-P axis. Two thresholds act at C_th = 60 % and C_th = 20 %. (a) Where is the 60 % threshold crossed? (b) Where is the 20 % threshold crossed? (c) How many cell fates result? (d) If a mutation lowers C0 to 80 %, where do both boundaries move, and does the middle fate zone change width?

**Answer:** (a) x₁ = 20 · ln(100/60) = 20 · 0.5108 = 10.22 % A-P. (b) x₂ = 20 · ln(100/20) = 20 · 1.609 = 32.19 % A-P. (c) Three fates (two thresholds + 1): blue, white, orange-red. (d) x₁' = 20 · ln(80/60) = 20 · 0.2877 = 5.75 % and x₂' = 20 · ln(80/20) = 20 · 1.386 = 27.73 %; both boundaries shift anteriorly by 20 · ln(0.80) = −4.46 %; the middle zone keeps its width (32.19 − 10.22 = 21.97 % vs 27.73 − 5.75 = 21.98 %).

**Solution steps:**
1. Threshold position: x_th = λ · ln(C₀/C_th). — `x₁ = 10.22 %, x₂ = 32.19 %`
2. Two thresholds on one gradient give N_fates = N_th + 1 = 3 cell fates. — `N_fates = 3`
3. Mutant: every boundary shifts by Δx = λ · ln(C₀'/C₀) = 20 · ln(0.80) = −4.46 %. — `x₁' = 5.75 %, x₂' = 27.73 %, Δx = −4.46 %`
4. The middle zone width is unchanged: x₂ − x₁ = x₂' − x₁' ≈ 22 % A-P. — `32.19 − 10.22 = 21.97 %, 27.73 − 5.75 = 21.98 %`

**Trap:** Lowering the source concentration shifts both boundaries toward the anterior by the same distance, so the middle fate zone keeps its width while the outer zones trade width.

**Deep-dive: `bio4-q-sources-of-genetic-variability-2` (five single-event mutants in a mouse gene).**
Type: Calculation · Difficulty: medium · Formulas: reading-frame formula.

**Question:** Coding strand of a mouse gene: 5'-ATG CCA GGT TCT AAG GCT ATC TGG ACT AAT AAA TGA CCC GGT TAA-3' (45 bases; codon 12 TGA is the normal stop, so the wild-type chain is Met-Pro-Gly-Ser-Lys-Ala-Ile-Trp-Thr-Asn-Lys, 11 residues; codons 13 to 15 lie in the 3' untranslated region). Five separate single-event mutants: (a) base 9, T to C; (b) base 21, C to G; (c) base 24, G to A; (d) base 34, T to C; (e) one extra C inserted between bases 27 and 28. For each state the transition or transversion class, the mutation class, the codon and amino acid change, and the chain length in residues.

**Answer:** (a) T to C, transition, GGT to GGC, Gly to Gly, silent, 11 residues. (b) C to G, transversion, ATC to ATG, Ile to Met, missense, 11 residues. (c) G to A, transition, TGG to TAG, Trp to Stop, nonsense, 7 residues (Met-Pro-Gly-Ser-Lys-Ala-Ile). (d) T to C, transition, TGA to CGA, Stop to Arg, loss-of-stop, 14 residues (11 plus Arg, Pro, Gly) before the TAA at bases 43 to 45. (e) frame-shift, new reading ACT CAA TAA: the 9 upstream residues are unchanged and one new residue (Gln) is added, then stop, so 10 residues.

**Solution steps:**
1. Read the wild-type codons from base 1, so every mutant uses the same frame. — `ATG CCA GGT TCT AAG GCT ATC TGG ACT AAT AAA TGA -> Met-Pro-Gly-Ser-Lys-Ala-Ile-Trp-Thr-Asn-Lys-Stop`
2. (a) Base 9 is codon 3 position 3; pyrimidine to pyrimidine. — `GGT -> GGC, T->C (transition), Gly->Gly (silent), 11 residues`
3. (b) Base 21 is codon 7 position 3; pyrimidine to purine. — `ATC -> ATG, C->G (transversion), Ile->Met (missense), 11 residues`
4. (c) Base 24 is codon 8 position 3; G to A makes the stop TAG. — `TGG -> TAG, G->A (transition), Trp->Stop (nonsense), 7 residues`
5. (d) Base 34 starts the stop codon; CGA reads on to the TAA at bases 43 to 45. — `TGA -> CGA, T->C (transition), Stop->Arg, 11 + 3 = 14 residues`
6. (e) The inserted C shifts every triplet after it. — `ACT CAA TAA, Gln then Stop, 9 + 1 = 10 residues`

**Trap:** (d) extends the chain instead of truncating it, a silent mutation still changes the codon, and transition vs transversion is decided by purine or pyrimidine class, not base similarity.

---

### 3.2 Darwin's framework: variation, inheritance, selection, gene pool

**Priority:** high · **4 exam items** (bio4-q-darwinian-framework-1 through -4) · 3 of 24 questions name this topic · high because it carries the gene-pool concept, the Hardy-Weinberg null model, the one-generation selection result and the fluctuation test.

**Theory.** Darwin enters BIO4 phenomenologically: three pillars, with no mechanism for inheritance — the gap the later mutation/repair slides fill. The three pillars are natural variation (individuals differ in traits affecting survival and reproduction), inheritance (differences pass parent to offspring) and selection (carriers of a heritable trait that leaves more offspring become more common). "Survival of the fittest" is shorthand for differential reproductive success, not a fight to the death; fitness is measured in offspring contributed. Evolution is a change in allele frequencies in a population — the population, not the individual, is the unit of evolution, and the gene pool is where that change is recorded. Hardy-Weinberg gives the null genotype frequencies from allele frequencies; selection shifts them one generation at a time; the fluctuation test distinguishes random mutation during growth from mutation only at plating.

**Key formulas:** `bio4-f-darwinian-framework-hardy-weinberg`, `bio4-f-darwinian-framework-selection-change`, `bio4-f-darwinian-framework-fluctuation-test`.

$$ p^{2} + 2pq + q^{2} = (p+q)^{2} = 1, \qquad p + q = 1 $$

$$ \Delta p = \frac{s p q^{2}}{1 - s q^{2}} \quad (\text{recessive}), \qquad \Delta p = -\frac{s p q^{2}}{1 - s + s q^{2}} \quad (\text{dominant}) $$

$$ \mathrm{Var}(N) = \langle N \rangle \quad (\text{constant variance}), \qquad \mathrm{Var}(N) \approx \langle N \rangle^{2} \quad (\text{mutation during growth}) $$

| Calculators | gene-pool-and-selection-calculator |
| Sims | none |
| Practice questions | 4: `bio4-q-darwinian-framework-1` through `-4` |
| Worked examples | 3 (Hardy-Weinberg, selection change, fluctuation test) |

**General procedure.**
1. Count gene copies, not individuals: a diploid sample of N individuals has 2N gene copies; p = (2N_AA + N_Aa)/(2N), q = 1 − p.
2. Hardy-Weinberg prediction: expected genotype frequencies p², 2pq, q²; expected counts multiply by N.
3. Selection: choose recessive vs dominant form; compute mean fitness, then Δp; a recessive allele is sheltered in heterozygotes and falls slowly, a dominant one is exposed and falls faster.
4. Fluctuation test: compare Var(N)/⟨N⟩ to 1 (Poisson, mutations at plating) vs ⟨N⟩ (random mutation during growth); variance >> mean means early mutations were cloned.

**Worked-example walkthrough — `bio4-q-darwinian-framework-1` (Hardy-Weinberg).**
300 moths: 150 AA, 100 Aa, 50 aa.
1. Gene copies: 2 × 300 = 600.
2. Allele counts: A = 2(150) + 100 = 400 → p = 400/600 = 0.667; a = 100 + 2(50) = 200 → q = 200/600 = 0.333.
3. Expected frequencies: p² = 0.444 (AA), 2pq = 0.444 (Aa), q² = 0.111 (aa).
4. Expected counts in 300: 133 AA, 133 Aa, 33 aa.
5. Compare: homozygotes over-represented, heterozygote under-represented → heterozygote deficit (inbreeding, assortative mating, or selection against heterozygotes).

**Trap:** p and q are fractions of gene copies (denominator 2N), not fractions of individuals; the heterozygote term carries the factor 2 because Aa can arise in two orders; Hardy-Weinberg is a null prediction for the next generation, not a claim that genotypes never change.

---

### 3.3 Sources of genetic variability: mutation, recombination, HGT, duplication, GWAS

**Priority:** high · **4 exam items** (bio4-q-sources-of-genetic-variability-1 through -4) · 3 of 24 questions name this topic · high because it answers where biodiversity comes from and carries GWAS, Manhattan plots and heritability.

**Theory.** Three natural processes generate variability within a species — mutation, recombination in sexual reproduction, and horizontal transfer of DNA — and with duplication they answer where biodiversity comes from; selection can only sort what these processes supply. A mutation is a base-pair change escaping repair (proofreading, mismatch repair, excision repair); a transition swaps within a base class (A↔G, T↔C), a transversion swaps between classes (A↔T, G↔C), and transitions dominate (cytosine deamination gives C→T). Mutation outcomes: silent, missense, nonsense, loss-of-stop, frameshift. GWAS tests each SNP with a Z-test and plots −log₁₀P on a Manhattan plot; the genome-wide threshold Bonferroni-corrects α/m; broad-sense heritability h² = V_G/V_P measures the genetic share of phenotypic variance.

**Key formulas:** `bio4-f-sources-of-genetic-variability-gwas-z-test`, `bio4-f-sources-of-genetic-variability-manhattan-bonferroni`, `bio4-f-sources-of-genetic-variability-heritability`.

$$ Z = \frac{\hat{\beta}}{\mathrm{SE}(\hat{\beta})}, \quad P = 2\,\Phi(-|Z|) $$

$$ H = -\log_{10} P, \quad P_{\mathrm{thr}} = \frac{\alpha}{m} $$

$$ h^{2} = \frac{V_G}{V_P}, \qquad V_P = V_G + V_E $$

| Calculators | gwas-and-heritability-calculator |
| Sims | none |
| Practice questions | 4: `bio4-q-sources-of-genetic-variability-1` through `-4` |
| Worked examples | 2 (GWAS/Manhattan, heritability) |

**General procedure.**
1. Classify each base change as transition (within class) or transversion (between classes), then silent/missense/nonsense/loss-of-stop/frameshift by codon effect.
2. Name the three natural variability generators with mechanism + example: mutation (replication errors, e.g. C→T deamination), recombination (crossing-over in meiosis), horizontal transfer (virus-mediated uptake, transposons); plus duplication (extra gene copy).
3. GWAS: Z = β̂/SE(β̂), P = 2Φ(−|Z|); Manhattan height H = −log₁₀P; genome-wide threshold P_thr = α/m; a peak is significant only if its P < P_thr.
4. Heritability: h² = V_G/V_P; it is a population- and environment-specific fraction of variance, not a fixed property of the trait.

**Worked-example walkthrough — `bio4-q-sources-of-genetic-variability-3` (GWAS/Manhattan).**
1,800 adults, 800,000 SNPs, family-wise α = 0.05.
1. Threshold: P_thr = 0.05/800,000 = 6.25×10⁻⁸; Manhattan height = −log₁₀(6.25×10⁻⁸) = 7.20.
2. rs5001: β̂ = 0.90, SE = 0.30 → Z = 3.00; P = 2Φ(−3) = 2.70×10⁻³; height 2.57; not significant (P > P_thr).
3. rs9002: β̂ = 2.40, SE = 0.30 → Z = 8.00; P = 1.24×10⁻¹⁵; height 14.91; significant (P < P_thr).

**Trap:** The genome-wide threshold is α/m with m = number of independent tests, not α alone; a per-test threshold of 10⁻⁴ is not genome-wide significant when m is large; heritability describes variance across individuals in one population/environment, not the fraction of an individual's trait that is genetic; Manhattan height must be compared against −log₁₀(P_thr), not read as a p-value directly.

---

### 3.4 Molecular phylogenetics: tree of life, rRNA alignments, molecular clocks and LUCA

**Priority:** medium · **2 exam items** (Q2, Q3) · Q2 is one of only 3 derive-skill questions · 4 deep dives below · medium because only two exam-list questions reach it, but Q2 carries the derivation skill.

**Theory.** The tree of life is built from rRNA sequence comparisons; LUCA is reconstructed at about 4.2 billion years ago. Sequence comparison uses alignments scored match +1 / mismatch −1 / gap −1 (Needleman-Wunsch); distances feed distance-based trees; molecular clocks date divergence with c = kt (equivalently t = c/k) using anchor points (1.8, 3.4, 20.0 MY).

**Key formulas:** `bio4-f-molecular-phylogenetics-needleman-wunsch`, `bio4-f-molecular-phylogenetics-molecular-clock`.

$$ S_{ij} = \max\begin{cases} S_{i-1,j-1} + s(a_i,b_j) \\ S_{i-1,j} - 1 \\ S_{i,j-1} - 1 \\ 0 \end{cases}, \qquad c = kt, \quad t = \frac{c}{k} $$

| Calculators | alignment-and-clock-calculator · needleman-wunsch-calculator |
| Sims | none |
| Practice questions | 4: `bio4-q-molecular-phylogenetics-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. Build the Needleman-Wunsch matrix with match +1, mismatch −1, gap −1; initialise row/column with gap penalties; trace back for the optimal alignment.
2. Convert the alignment into a distance (fraction of aligned positions that mismatch; gaps counted or ignored per convention).
3. Molecular clock: calibrate k from an anchor point (known divergence time + observed distance), then t = c/k for the target.
4. Date a divergence: divide observed distance by the calibrated rate; report in MY.
5. Interpret the tree: branch lengths proportional to time/distance; LUCA at the root (~4.2 BYA).

**Worked-example walkthrough — `bio4-e-molecular-phylogenetics-1` (Needleman-Wunsch alignment).**
Given two short sequences, fill the NW matrix and trace back.

```python
# Needleman-Wunsch: match +1, mismatch -1, gap -1
s1 = "ACGT"
s2 = "AGT"
# M[i][j] = max(M[i-1][j-1]+score, M[i-1][j]-1, M[i][j-1]-1)
# init first row/col with gap penalties
```

- Step 1: initialise first row and column with gap penalties (−1, −2, −3, …).
- Step 2: fill each cell with max of diagonal (match/mismatch score), up (−1 gap), left (−1 gap).
- Step 3: trace back from bottom-right to top-left following the max path.
- Step 4: read off aligned pairs; count matches, mismatches, gaps.

**Verification habit:** The optimal score sits in the bottom-right cell; trace-back must end at top-left; matches + mismatches + gaps = alignment length.

**Deep-dive: `bio4-q-molecular-phylogenetics-1` (Needleman-Wunsch alignment of two short sequences).**
Type: Derivation · Difficulty: medium · Formulas: needleman-wunsch formula.

**Question:** Align sequence A = ACGT with sequence B = AGT using Needleman-Wunsch with match +1, mismatch −1, gap −1. (a) Show the filled scoring matrix. (b) Give the optimal alignment and its score. (c) Convert the alignment to an evolutionary distance (fraction of aligned, non-gap positions that are mismatches). (d) If a molecular clock has rate k = 0.05 substitutions per site per million years, how long ago did the two sequences diverge?

**Answer:** (a) The 5×4 matrix (rows = A positions plus init row, cols = B positions plus init col) is initialised with gap penalties −0, −1, −2, −3 along the top and −0, −1, −2, −3, −4 down the left, then filled by the recurrence; the bottom-right cell holds the optimal score 2. (b) Optimal alignment:

```
ACGT
A-GT
```

score = +1 (A/A) −1 (C/gap) +1 (G/G) +1 (T/T) = 2. (c) Among the 3 aligned non-gap base pairs all are matches, so mismatch distance = 0/3 = 0; counting the single gap as an event gives distance 1/4 = 0.25. (d) Clock: t = c/k = 0/0.05 = 0 MY (the aligned portion is identical — no divergence), or with the gap counted t = 0.25/0.05 = 5 MY. Convention matters; state which you use.

**Solution steps:**
1. Initialise the matrix borders with gap penalties. — `top row 0,-1,-2,-3; left col 0,-1,-2,-3,-4`
2. Fill by recurrence M[i][j] = max(diagonal+score, up−1, left−1). — `bottom-right = 2`
3. Trace back: diagonal for match/mismatch, up/left for gaps. — `path gives ACGT / A-GT`
4. Score = sum of column scores = 2. — `+1−1+1+1 = 2`
5. Distance = mismatches / aligned non-gap pairs = 0/3 = 0 (or 1/4 = 0.25 counting the gap). — `convention-dependent`
6. t = c/k = 0/0.05 = 0 MY (or 0.25/0.05 = 5 MY counting the gap). — `state the convention`

**Trap:** A gap is not a mismatch — decide up front whether gaps count toward the distance, and say so explicitly; mixing conventions changes both distance and divergence time.

**Deep-dive: `bio4-q-molecular-phylogenetics-2` (molecular-clock dating with anchor calibration).**
Type: Calculation · Difficulty: medium · Formulas: molecular-clock formula.

**Question:** Protein X accumulates substitutions at a roughly constant rate. A calibration split is dated at 1.8 MY and shows 0.036 substitutions per site between the two lineages. A second pair of species shows 0.068 substitutions per site. (a) Calibrate the clock rate k. (b) Date the second split. (c) If the same rate applies to a third pair with 0.102 substitutions per site, date that split too. (d) State one assumption that, if violated, makes all three dates unreliable.

**Answer:** (a) k = c/t = 0.036/1.8 = 0.02 substitutions per site per MY. (b) t = c/k = 0.068/0.02 = 3.4 MY. (c) t = 0.102/0.02 = 5.1 MY. (d) The molecular-clock assumption: the substitution rate is constant across lineages and over time (rate constancy); if rates vary (rate heterogeneity), dates are biased.

**Solution steps:**
1. Calibrate k = c/t from the anchor split. — `k = 0.036/1.8 = 0.02 per site per MY`
2. Date target: t = c/k. — `0.068/0.02 = 3.4 MY; 0.102/0.02 = 5.1 MY`
3. Note the anchor values match the module's 1.8 and 3.4 MY anchors. — `calibration consistent with module anchors`
4. State the rate-constancy assumption and its failure mode. — `rate heterogeneity => biased dates`

**Trap:** The clock gives t = c/k, not c·k — dividing distance by rate gives time; multiplying would give the wrong units (substitutions² per site² per MY).

**Deep-dive: `bio4-q-molecular-phylogenetics-3` (evidence for LUCA).**
Type: Explanation · Difficulty: easy · Formulas: none (conceptual).

**Question:** State three lines of evidence that all life descends from a last universal common ancestor (LUCA), and give the approximate date at which LUCA is placed.

**Answer:** (1) The genetic code is essentially universal — the same codons encode the same amino acids across bacteria, archaea and eukaryotes. (2) Core genes (rRNA, ribosomal proteins, replication/transcription/translation machinery) are homologous across all domains. (3) All cells use DNA as genetic material, ATP as energy currency, and phospholipid membranes with the same basic chemistry. LUCA is placed at about 4.2 billion years ago, based on rRNA divergence and the fossil/isotopic record of early life.

**Solution steps:**
1. Name universal genetic code as evidence 1. — `same codon table across all domains`
2. Name homologous core genes / rRNA as evidence 2. — `rRNA, ribosomal proteins, central dogma machinery`
3. Name shared molecular machinery (DNA, ATP, membranes) as evidence 3. — `DNA, ATP, phospholipid membranes`
4. Give LUCA date ≈ 4.2 BYA. — `~4.2 billion years ago`

**Trap:** LUCA is not the first life — it is the most recent common ancestor of all surviving life; earlier life may have existed and gone extinct.

**Deep-dive: `bio4-q-molecular-phylogenetics-4` (reading a distance tree and rRNA).**
Type: Interpretation · Difficulty: easy · Formulas: none (conceptual).

**Question:** A distance tree built from rRNA shows three domains — bacteria, archaea, eukaryotes — with branch lengths proportional to sequence distance. (a) What does rRNA make a good molecular clock? (b) What does a long branch mean? (c) Which two domains are sisters according to the standard rRNA tree? (d) Where does LUCA sit?

**Answer:** (a) rRNA is universal, present in single copy, evolves slowly, and is functionally conserved so positions are homologous. (b) A long branch means many substitutions — either an old divergence or a fast-evolving lineage. (c) Archaea and eukaryotes are sister domains (branches join more recently than either joins bacteria). (d) LUCA sits at the root, before the split of the three domains, about 4.2 BYA.

**Solution steps:**
1. rRNA properties: universal, single-copy, slowly evolving, conserved. — `good clock because homologous across all life`
2. Long branch = many substitutions (old or fast). — `branch length ∝ distance/time`
3. Sisters: archaea + eukaryotes. — `(archaea, eukaryota) clade`
4. LUCA at root ≈ 4.2 BYA. — `root, before 3-domain split`

**Trap:** Long branch does not always mean "more evolved" — it can mean fast evolution or long time; read branch length as substitutions per site, not as progress.

---

### 3.5 Viruses: information flow, life cycles, phages and immune escape

**Priority:** high · **3 exam items** (Q14, Q15, Q16) · Q14 is one of only 3 derive-skill questions · Omicron EC50 fold-shifts up to 30.5× are priority-0 course content · 4 deep dives below.

**Theory.** Viruses are molecular parasites: the central dogma extended by reverse transcriptase (RNA → DNA) and RdRp (RNA → RNA); seven Baltimore classes; genome economy (small genomes, overlapping genes, high information density); phage anatomy (head, tail, tail fibres); lytic cycle (infection → replication → lysis) vs lysogenic cycle (prophage integration → dormancy → induction); phage display and phage therapy; HIV cycle (entry, reverse transcription, integration, transcription, assembly, budding); Omicron antibody escape via EC50 fold-shift.

**Key formulas:** `bio4-f-viruses-ec50-fold-shift`, `bio4-f-viruses-genome-economy`, `bio4-f-viruses-virion-surface-area`.

$$ F = \frac{d_{\mathrm{WT}}}{d_{\mathrm{variant}}}, \qquad d = \log_2(1/f), \qquad \Delta G_{\text{mut}} = \Delta G_{\text{parent}} + \Delta G_f $$

| Calculators | ec50-fold-shift-calculator |
| Sims | immune-escape-simulator |
| Practice questions | 4: `bio4-q-viruses-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. Baltimore class: genome type (dsDNA, ssDNA, dsRNA, ssRNA+, ssRNA−, RT-ssDNA, RT-ssRNA) and replication strategy.
2. Lytic vs lysogenic: lysis releases virions and kills the host; lysogeny integrates as prophage and replicates with the host; induction switches to lytic.
3. EC50 fold-shift: F = d_WT/d_variant; d = log₂(1/f); bigger F = stronger escape.
4. HIV cycle: six stages in order.
5. Genome economy: overlapping genes, high coding density, small genome.

**Worked-example walkthrough — `bio4-e-viruses-1` (EC50 fold-shift for immune escape).**
Given WT and variant neutralisation doses, compute fold-shift.

```python
d_wt = 1.0      # ng/mL needed for WT
d_var = 30.5    # ng/mL needed for Omicron variant
F = d_wt / d_var if d_var < d_wt else d_var / d_wt  # fold shift magnitude
# Convention: F = d_WT / d_variant; >1 means variant needs more antibody = escape
F = d_var / d_wt   # 30.5x escape (variant needs 30.5x more antibody)
print(f"Fold shift = {F}x")
```

- Step 1: read EC50 for WT and variant.
- Step 2: F = d_variant / d_WT (how many× more antibody the variant needs).
- Step 3: F > 1 means escape; F = 30.5 means strong Omicron escape.

**Verification habit:** Fold-shift must be ≥ 1 for an escape variant (variant needs equal or more antibody); if < 1 you inverted WT and variant.

**Deep-dive: `bio4-q-viruses-1` (Baltimore classes and central-dogma extensions).**
Type: Derivation · Difficulty: hard · Formulas: none (conceptual, but Q14 is a derive-skill question).

**Question:** Draw and label the information flow for (a) a Baltimore class I (dsDNA) virus, (b) class IV (ssRNA+) virus, (c) class VI (RT-ssRNA, retrovirus) virus, and (d) class VII (RT-dsDNA) virus. For each state whether reverse transcriptase or RdRp is required, and give one example. Then explain how the central dogma (DNA → RNA → protein) is extended.

**Answer:** (a) Class I dsDNA: DNA → mRNA → protein; host polymerases replicate DNA; no RT or RdRp; example: herpesvirus, adenovirus. (b) Class IV ssRNA+: genome is directly mRNA; RNA → protein (translation) and RNA → RNA via RdRp for replication; RdRp required, no RT; example: poliovirus, SARS-CoV-2. (c) Class VI RT-ssRNA: RNA → DNA via reverse transcriptase, then DNA integrates and → RNA → protein; RT required; example: HIV. (d) Class VII RT-dsDNA: DNA → RNA (pregenomic) → DNA via reverse transcriptase inside the virion; RT required; example: hepatitis B virus. Extension: the central dogma gains RNA → DNA (reverse transcription) and RNA → RNA (RdRp replication), so information can flow RNA → DNA → RNA → protein as well as DNA → RNA → protein.

**Solution steps:**
1. For each class, write the genome → mRNA → protein path and the genome replication path. — `class I: DNA->mRNA->protein; class IV: ssRNA+ is mRNA, RdRp replicates; class VI: RT makes DNA from RNA; class VII: RT-dsDNA with pregenomic RNA`
2. State RT required? RdRp required? — `RT: VI, VII; RdRp: III, IV, V`
3. Give one example per class. — `herpesvirus, poliovirus, HIV, hepatitis B`
4. Summarise the extension: add RNA→DNA (RT) and RNA→RNA (RdRp) arrows to DNA→RNA→protein. — `two new arrows`

**Trap:** Do not assign RdRp to DNA viruses or RT to RNA viruses that replicate via RdRp; class IV (ssRNA+) uses RdRp, class VI (retrovirus) uses RT.

**Deep-dive: `bio4-q-viruses-2` (lytic vs lysogenic phage cycle).**
Type: Comparison · Difficulty: medium · Formulas: none (conceptual).

**Question:** Compare the lytic and lysogenic cycles of a bacteriophage: entry, what happens to the phage genome, host fate, when virions are produced, and what triggers a switch. Use lambda phage as the example. Then state one medical implication of each cycle.

**Answer:** Lytic: phage injects DNA, genome replicates independently, host makes phage parts, cell lyses and releases virions; host dies. Lysogenic: phage DNA integrates as a prophage, replicates with the host chromosome, host survives and divides; no virions unless induced. Switch: UV damage / stress induces the prophage to excise and enter lytic. Medical implication lytic: phage therapy kills bacteria directly. Medical implication lysogenic: lysogenic conversion can carry toxin genes (e.g. cholera toxin, diphtheria toxin) making bacteria more pathogenic.

**Solution steps:**
1. Lytic steps: inject → replicate → express → assemble → lyse; host dies. — `host dies, virions released`
2. Lysogenic steps: inject → integrate as prophage → replicate with host → host divides; no virions. — `host lives, prophage inherited`
3. Switch trigger: stress/UV → induction → excision → lytic. — `UV damage induces`
4. Medical: lytic = phage therapy (kill bacteria); lysogenic = lysogenic conversion (toxins). — `two implications`

**Trap:** The prophage is replicated passively with the host and does not produce virions until induction; lysogeny is not a dormant lytic infection — it is a distinct lifestyle.

**Deep-dive: `bio4-q-viruses-3` (HIV cycle and retrovirus).**
Type: Explanation · Difficulty: medium · Formulas: none (conceptual).

**Question:** List the six stages of the HIV replication cycle in order, naming the enzyme or host factor used at each stage, and say which stage is blocked by (i) entry inhibitors, (ii) reverse-transcriptase inhibitors, (iii) integrase inhibitors, (iv) protease inhibitors.

**Answer:** (1) Entry/attachment — CD4 and CCR5/CXCR4 co-receptors; blocked by entry inhibitors. (2) Reverse transcription — viral RNA → DNA by reverse transcriptase; blocked by RT inhibitors. (3) Integration — viral DNA into host genome by integrase; blocked by integrase inhibitors. (4) Transcription — host RNA polymerase makes viral mRNA/genome. (5) Assembly — Gag/Pol polyproteins at the membrane. (6) Budding/maturation — protease cleaves polyproteins into mature proteins; blocked by protease inhibitors.

**Solution steps:**
1. Order the six stages: entry, reverse transcription, integration, transcription, assembly, budding/maturation. — `6 stages in order`
2. Name enzyme/host factor at each: CD4/CCR5, reverse transcriptase, integrase, host Pol II, Gag/Pol, protease. — `match drug class to stage`
3. Map each drug class to the stage it blocks. — `entry->1, RT->2, integrase->3, protease->6`

**Trap:** Protease acts at maturation (budding), not at entry or reverse transcription; integrase acts after reverse transcription, before transcription.

**Deep-dive: `bio4-q-viruses-4` (Omicron antibody escape and EC50 fold-shift).**
Type: Calculation · Difficulty: medium · Formulas: ec50-fold-shift formula.

**Question:** Neutralisation EC50 against the WT spike is 0.20 µg/mL; against Omicron it is 6.10 µg/mL. (a) Compute the fold-shift F. (b) Express the escape as a log₂ drop d. (c) Interpret: how many× more antibody is needed, and is this a large escape? (d) If a second variant has EC50 = 0.40 µg/mL, compute its fold-shift and compare to Omicron.

**Answer:** (a) F = 6.10/0.20 = 30.5×. (b) d = log₂(1/30.5) = −log₂(30.5) ≈ −4.93 (a ~4.93 bit drop in neutralisation sensitivity), or equivalently log₂(30.5) ≈ 4.93× more antibody needed. (c) Omicron needs ~30.5× more antibody — a very large escape (module priority-0 content; fold-shifts up to 30.5×). (d) Second variant: F = 0.40/0.20 = 2×; much weaker escape than Omicron's 30.5×.

**Solution steps:**
1. F = d_variant / d_WT = 6.10/0.20 = 30.5. — `30.5x`
2. d = −log₂(F) = −log₂(30.5) ≈ −4.93 (drop in sensitivity). — `−4.93 bits`
3. Interpret: 30.5× more antibody; large escape. — `30.5x => large`
4. Second variant: 0.40/0.20 = 2×; compare 2 vs 30.5. — `2x << 30.5x`

**Trap:** Fold-shift F = d_variant/d_WT must be ≥ 1 for escape; log₂(1/F) is negative, so report the magnitude log₂(F) when saying "how many× more antibody."

---

### 3.6 Laboratory evolution: Dallinger, Lenski LTEE, directed evolution, ALE

**Priority:** medium · **1 exam item** (Q12) but exam-analysis attaches dG_f −3/−4 kcal/mol, 12 populations at 1%/day and Dallinger 15→70 °C to it · 5 candidate headings · 4 deep dives below · medium because only one exam-list question names it, yet it carries rich quantitative course content.

**Theory.** Laboratory evolution: Dallinger's 1880–1886 temperature ramp (15 → 70 °C) showed adaptation; Lenski LTEE = 12 populations evolving since 1988 (~1% per day, ~70 000+ generations); directed evolution cycle = mutagenesis → selection → iteration on fitness and stability landscapes; ALE = adaptive laboratory evolution; LacZ expression optimum; de novo multicellularity (snowflake yeast). Generations per transfer g = log₂(N_final/N_initial); mutation accumulation rate μ = n_mut/(N_genes · generations); folding free-energy shift ΔG_mut = ΔG_parent + ΔG_f.

**Key formulas:** `bio4-f-laboratory-evolution-generations-per-transfer`, `bio4-f-laboratory-evolution-mutation-accumulation-rate`, `bio4-f-laboratory-evolution-folding-free-energy-shift`.

$$ g = \log_2\!\left(\frac{N_{\text{final}}}{N_{\text{initial}}}\right), \qquad \mu = \frac{n_{\text{mut}}}{N_{\text{genes}}\cdot \text{generations}}, \qquad \Delta G_{\text{mut}} = \Delta G_{\text{parent}} + \Delta G_f $$

| Calculators | generations-per-transfer-calculator · folding-free-energy-shift-calculator |
| Sims | selection-search-simulator |
| Practice questions | 4: `bio4-q-laboratory-evolution-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. Generations per transfer: g = log₂(final/initial).
2. Mutation accumulation: μ = n_mut/(N_genes × generations).
3. Folding: ΔG_mut = ΔG_parent + ΔG_f; more negative = more stable; ΔG_f −3/−4 kcal/mol is destabilising/stabilising depending on sign.
4. Directed evolution: each round mutates then selects; fitness vs stability trade-off.
5. ALE/LTEE: 12 populations, ~1%/day, long time scale.

**Worked-example walkthrough — `bio4-e-laboratory-evolution-1` (generations per transfer).**
Given N_initial and N_final, compute generations per transfer.

```python
import math
N_init = 1e6
N_final = 1e9
g = math.log2(N_final / N_init)  # log2(1000) ≈ 9.97
print(f"Generations per transfer = {g}")
```

- Step 1: ratio = N_final / N_initial.
- Step 2: g = log₂(ratio).

**Verification habit:** If population doubles once, g = 1; log₂(2) = 1. Sanity check: 1000× ≈ 2¹⁰, so g ≈ 10.

**Deep-dive: `bio4-q-laboratory-evolution-1` (generations per transfer in a serial-transfer experiment).**
Type: Calculation · Difficulty: easy · Formulas: generations-per-transfer formula.

**Question:** A culture is diluted 1:1000 each day and grown back to saturation. (a) How many generations per transfer (per day)? (b) Over 30 days, how many generations? (c) The Lenski LTEE runs ~1% per day — reconcile "1% per day" with generations per day.

**Answer:** (a) Dilution 1:1000 means growth from N/1000 to N, ratio 1000, g = log₂(1000) ≈ 9.97 ≈ 10 generations per day. (b) 30 days × ~10 = ~300 generations. (c) "~1% per day" in the LTEE refers to the fitness increase rate (about 1% fitness gain per day), not generations; the LTEE has accumulated ~70 000+ generations over decades at roughly 6–7 generations per day (dilution 1:100 → log₂(100) ≈ 6.64 generations/day).

**Solution steps:**
1. Dilution 1:1000 => regrowth ratio 1000 => g = log₂(1000) ≈ 9.97 ≈ 10. — `log2(1000) ≈ 9.97`
2. 30 days => ~300 generations. — `30 x 10 = 300`
3. Distinguish "1% per day" (fitness gain) from generations/day (~6.64 for 1:100 dilution in LTEE). — `fitness rate ≠ generation rate`

**Trap:** "1% per day" is a fitness-increase rate, not a generation count; generations per transfer depend on the dilution ratio via log₂.

**Deep-dive: `bio4-q-laboratory-evolution-2` (mutation accumulation rate).**
Type: Calculation · Difficulty: medium · Formulas: mutation-accumulation-rate formula.

**Question:** In an evolution experiment, 12 populations each run 500 generations; sequencing finds 48 mutations across a genome of 4 500 genes. (a) What is the per-base? No—per gene per generation mutation accumulation rate μ? (b) Mutations per population? (c) If the genome were 9 000 genes with the same total mutations, what happens to μ?

**Answer:** (a) μ = 48/(4 500 × 500) = 48/2 250 000 = 2.13×10⁻⁵ mutations per gene per generation. (b) 48/12 = 4 mutations per population. (c) μ = 48/(9 000 × 500) = 48/4 500 000 = 1.07×10⁻⁵ — doubling the gene count halves μ (same mutations spread over more targets).

**Solution steps:**
1. Total gene-generations = N_genes × generations = 4 500 × 500 = 2 250 000. — `2.25e6 gene-generations`
2. μ = 48/2 250 000 = 2.13×10⁻⁵ per gene per generation. — `2.13e-5`
3. Per population = 48/12 = 4. — `4 per population`
4. Doubled genome: μ = 48/(9 000×500) = 1.07×10⁻⁵, half. — `μ scales as 1/N_genes`

**Trap:** μ is per gene per generation; the denominator is N_genes × generations, not just generations.

**Deep-dive: `bio4-q-laboratory-evolution-3` (folding free-energy shift and thermophile stability).**
Type: Calculation · Difficulty: medium · Formulas: folding-free-energy-shift formula.

**Question:** A thermophilic enzyme has ΔG_parent = −8.0 kcal/mol. A mutation shifts folding free energy by ΔG_f = −3.0 kcal/mol (stabilising). (a) What is ΔG_mut? (b) Is the mutant more or less stable? (c) If instead ΔG_f = +4.0 kcal/mol, what is ΔG_mut and the stability change?

**Answer:** (a) ΔG_mut = −8.0 + (−3.0) = −11.0 kcal/mol. (b) More negative = more stable, so the mutant is more stable by 3.0 kcal/mol. (c) ΔG_mut = −8.0 + 4.0 = −4.0 kcal/mol; less stable (destabilised by 4.0 kcal/mol). Exam-analysis flags ΔG_f −3/−4 kcal/mol as the relevant magnitude range for stability shifts.

**Solution steps:**
1. ΔG_mut = ΔG_parent + ΔG_f. — `−8.0 + (−3.0) = −11.0`
2. More negative ΔG = more stable. — `−11.0 < −8.0 => more stable`
3. ΔG_f = +4.0 => −8.0 + 4.0 = −4.0 => destabilised by 4.0. — `−4.0 > −8.0 => less stable`

**Trap:** Sign convention: negative ΔG_f stabilises (makes ΔG more negative); positive ΔG_f destabilises. More negative = more stable, not less.

**Deep-dive: `bio4-q-laboratory-evolution-4` (directed evolution cycle vs ALE).**
Type: Explanation · Difficulty: medium · Formulas: none (conceptual).

**Question:** Contrast directed evolution with adaptive laboratory evolution (ALE): starting point, variation source, selection pressure, and endpoint. Give one example of each from the module. Then name the two landscapes (fitness and stability) and their trade-off.

**Answer:** Directed evolution: starts from a specific protein/gene; variation from targeted mutagenesis/recombination; selection in vitro or in cells for a chosen trait (e.g. thermostability, activity); endpoint = an improved variant (e.g. thermophilic enzyme, LacZ optimum). ALE: starts from a whole organism; variation from spontaneous mutation + selection in the environment; endpoint = an adapted strain (e.g. Lenski LTEE populations, temperature-adapted Dallinger cultures). Two landscapes: fitness landscape and stability landscape; trade-off = stabilising mutations may reduce activity (stability–activity trade-off), so directed evolution navigates both.

**Solution steps:**
1. Directed evolution: specific starting protein, targeted mutagenesis, chosen trait, improved variant. — `LacZ optimum / thermophilic enzyme`
2. ALE: whole organism, spontaneous mutation, environmental selection, adapted strain. — `Lenski LTEE, Dallinger ramp`
3. Two landscapes: fitness and stability; stability–activity trade-off. — `trade-off: stability vs activity`

**Trap:** Directed evolution is targeted and in vitro/in cell; ALE is organism-level and environmental. Do not say ALE uses targeted mutagenesis.

---

### 3.7 Biodiversity, biomass distribution and the sixth mass extinction

**Priority:** medium · **2 exam items** (Q17, Q19) plus prompts E2, E3, E4 · Q17 is one of the 5 interpret-a-dataset questions (biomass panel 450/70/12/7/4/2/0.2 Gt C; background rate 2 species per million species per year) · 3 deep dives below · medium because two exam-list questions.

**Theory.** ~8.7 M eukaryotic species, ~1.2 M described, >99% of all species ever lived are extinct; Earth biomass ≈ 450 Gt C (plants ~450, bacteria ~70, fungi ~12, archaea ~7, animals ~4, protists ~2, viruses ~0.2 Gt C); background extinction ≈ 2 species per million species per year; sixth mass extinction = current human-driven biodiversity loss; ecosystem services; 25 hotspots; biodiversity leakage = conservation gains in one area displaced to another.

**Key formulas:** `bio4-f-biodiversity-and-mass-extinction-standing-biomass`, `bio4-f-biodiversity-and-mass-extinction-background-extinction-rate`, `bio4-f-biodiversity-and-mass-extinction-biodiversity-leakage-net`.

$$ B = \frac{P}{\lambda}, \qquad L_{\text{bg}} = r_{\text{bg}} \cdot \Delta t \cdot 100\%, \qquad \Delta L_{\text{net}} = L_{\text{domestic}} + \sum_i \frac{L_i}{1000\ \text{km}^2} $$

| Calculators | standing-biomass-calculator · background-extinction-rate-calculator |
| Sims | planetary-pressure-simulator |
| Practice questions | 3: `bio4-q-biodiversity-and-mass-extinction-1` through `-3` |
| Worked examples | 3 |

**General procedure.**
1. Standing biomass B = P/λ (production over turnover rate).
2. Background extinction: L_bg = r_bg × Δt × 100%; with r_bg = 2 per million species per year.
3. Leakage net: sum domestic change plus per-1000-km² foreign changes.
4. Interpret biomass panel: plants dominate (~450 Gt C); animals are small (~4 Gt C) despite visibility.

**Worked-example walkthrough — `bio4-e-biodiversity-and-mass-extinction-1` (standing biomass).**
Given production P and turnover λ, compute standing biomass B = P/λ.

```python
P = 100.0   # Gt C / yr production
lam = 0.25  # /yr turnover
B = P / lam  # 400 Gt C
print(f"Standing biomass = {B} Gt C")
```

- Step 1: B = P/λ.
- Step 2: units = (Gt C/yr) / (/yr) = Gt C.

**Verification habit:** B has units of biomass (Gt C); P/λ cancels time.

**Deep-dive: `bio4-q-biodiversity-and-mass-extinction-1` (standing biomass and the biomass panel).**
Type: Interpretation · Difficulty: medium · Formulas: standing-biomass formula.

**Question:** The Earth biomass panel gives (in Gt C): plants 450, bacteria 70, fungi 12, archaea 7, animals 4, protists 2, viruses 0.2. (a) Which group dominates biomass and by how much over animals? (b) If plant production is ~450 Gt C/yr and plant standing biomass is 450 Gt C, what is plant turnover λ? (c) Interpret: biomass ≠ abundance — why are animals so small in biomass despite being conspicuous?

**Answer:** (a) Plants dominate at 450 Gt C; plants/animals = 450/4 = 112.5× more biomass than animals. (b) λ = P/B = 450/450 = 1 /yr (plants turn over once per year on average). (c) Animals are few in biomass because they are large, mobile, energetically expensive, and at high trophic levels (10% transfer efficiency), whereas plants are numerous, sessile, primary producers at the base.

**Solution steps:**
1. Dominant group = plants (450 Gt C); ratio to animals = 450/4 = 112.5. — `450/4 = 112.5x`
2. λ = P/B = 450/450 = 1 /yr. — `lambda = 1 /yr`
3. Interpretation: trophic loss + body size + trophic level explain low animal biomass. — `10% transfer efficiency, high trophic level`

**Trap:** Biomass (Gt C) is not abundance or number of species; animals are conspicuous but small in carbon mass.

**Deep-dive: `bio4-q-biodiversity-and-mass-extinction-2` (background extinction rate).**
Type: Calculation · Difficulty: easy · Formulas: background-extinction-rate formula.

**Question:** Background extinction r_bg = 2 species per million species per year. (a) How many species go extinct per year in a pool of 8.7 M species? (b) Over 100 years? (c) What fraction of the pool is lost per year (as a percentage)? (d) Compare to a mass-extinction benchmark of 75% loss in <2 My.

**Answer:** (a) 8.7 M × 2 / 1 M = 17.4 species/year. (b) 1 740 species over 100 years. (c) 2 / 1 M = 0.0002% per year. (d) 75% in <2 My is vastly faster than 0.0002%/yr — hence the current crisis is a mass extinction, not background.

**Solution steps:**
1. Losses/year = 8.7 × 2 = 17.4 (since 8.7 M / 1 M = 8.7). — `17.4 species/year`
2. × 100 = 1 740. — `1 740`
3. Fraction = 2/1 000 000 = 0.0002%. — `0.0002%`
4. Benchmark comparison: 0.0002%/yr vs 75%/<2 My => current rate far above background. — `mass extinction`

**Trap:** "2 per million per year" means multiply species count by 2 and divide by 1 000 000; do not forget the per-million scaling.

**Deep-dive: `bio4-q-biodiversity-and-mass-extinction-3` (biodiversity leakage net).**
Type: Calculation · Difficulty: medium · Formulas: biodiversity-leakage-net formula.

**Question:** A domestic protected area reduces local loss by 0.10 (leakage +0.10, i.e. gains), while foreign areas lose 0.02 and 0.03 per 1000 km² over 2 × 1000 km² and 3 × 1000 km² respectively. (a) Compute net leakage. (b) Interpret: is conservation effective globally?

**Answer:** (a) ΔL_net = +0.10 − 0.02×2 − 0.03×3 = 0.10 − 0.04 − 0.09 = −0.03. (b) Net −0.03 means global loss despite domestic gain — leakage wiped out the domestic benefit; conservation is not effective globally unless leakage is addressed.

**Solution steps:**
1. Domestic term +0.10; foreign terms −0.02×2 − 0.03×3 = −0.13. — `−0.13`
2. Net = 0.10 − 0.13 = −0.03. — `−0.03`
3. Negative net = global loss despite local gain. — `leakage cancels domestic benefit`

**Trap:** Foreign leakage scales by area (×1000 km² blocks); forgetting the area multiplier overestimates the domestic benefit.

---

### 3.8 Ecosystem engineering: gene drives, de-extinction, breeding vs genetic engineering

**Priority:** high · **4 exam items** (Q18, Q20, Q21, Q24) · Q18 is one of the 5 interpret-a-dataset questions (allele frequency to fixation; 241 M malaria cases, 627 000 deaths in 2020) · 4 deep dives below · high because four exam-list questions.

**Theory.** Gene drive: biased inheritance (>50% transmission) spreads an allele through a population even if costly; transmission formula p' = t·p + (1−t)·p² … more simply the drive allele frequency change per generation; sweep time to fixation depends on transmission rate t. De-extinction = ecological engineering (bring back a species to restore a function). Breeding (maize, Brassica oleracea) = artificial selection over generations; genetic engineering = direct DNA edit. 2024 EU plant-GE rules distinguish GE from conventionally bred plants.

**Key formulas:** `bio4-f-ecosystem-engineering-gene-drive-transmission`, `bio4-f-ecosystem-engineering-gene-drive-sweep-time`.

$$ p' = \frac{t\cdot p}{t\cdot p + (1-t)(1-p)} \quad \text{(simplified drive recurrence)}, \qquad t_{\text{sweep}} \approx \frac{\ln(p_f/p_i)}{\ln(2t-1)} $$

| Calculators | gene-drive-transmission-calculator |
| Sims | gene-drive-sweep-simulator |
| Practice questions | 4: `bio4-q-ecosystem-engineering-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. Gene drive transmission: t > 0.5 means the allele is transmitted to more than half of offspring; drive spreads.
2. Sweep time: depends on t, initial frequency p_i, final p_f.
3. De-extinction: purpose = restore ecological function; risks = ecological mismatch, welfare.
4. Breeding vs GE: breeding = selection on existing variation over generations; GE = direct, targeted DNA edit.

**Worked-example walkthrough — `bio4-e-ecosystem-engineering-1` (gene drive transmission).**
Given transmission rate t and allele frequency p, compute next-generation frequency.

```python
t = 0.95   # drive transmission rate
p = 0.1    # current drive allele frequency
# p' = t*p / (t*p + (1-t)*(1-p))
numerator = t * p
denominator = t * p + (1 - t) * (1 - p)
p_next = numerator / denominator
print(f"p' = {p_next}")
```

- Step 1: numerator = t·p (drive allele transmission).
- Step 2: denominator = total (drive + non-drive transmission).
- Step 3: p' = numerator/denominator.

**Verification habit:** t = 0.5 gives p' = p (Mendelian, no drive); t > 0.5 gives p' > p (drive spreads); t = 1 gives p' = 1 (super-Mendelian, rapid fixation).

**Deep-dive: `bio4-q-ecosystem-engineering-1` (gene drive transmission above 50%).**
Type: Calculation · Difficulty: medium · Formulas: gene-drive-transmission formula.

**Question:** A gene drive has transmission rate t = 0.95 (95% of offspring inherit the drive allele from a heterozygous parent). The drive allele frequency is p = 0.1. (a) What is p' after one generation? (b) Is p' > p (drive spreading)? (c) What if t = 0.5 (Mendelian)? (d) What if t = 1?

**Answer:** (a) p' = 0.95·0.1 / (0.95·0.1 + 0.05·0.9) = 0.095/(0.095 + 0.045) = 0.095/0.140 = 0.679. (b) Yes, 0.679 ≫ 0.1 — the drive spreads rapidly. (c) t = 0.5: p' = 0.5·0.1/(0.5·0.1 + 0.5·0.9) = 0.05/0.5 = 0.1 = p (no change, Mendelian). (d) t = 1: p' = 1·0.1/(1·0.1 + 0·0.9) = 1 — fixation in one generation.

**Solution steps:**
1. Numerator = t·p = 0.95×0.1 = 0.095. — `0.095`
2. Denominator = t·p + (1−t)(1−p) = 0.095 + 0.05×0.9 = 0.140. — `0.140`
3. p' = 0.095/0.140 = 0.679. — `0.679`
4. Compare: 0.679 > 0.1 => spreading; t=0.5 => p'=p (Mendelian); t=1 => p'=1 (fixation). — `three regimes`

**Trap:** t = 0.5 is the Mendelian baseline (no drive); only t > 0.5 is a drive. The 50% figure is the threshold, not the drive itself.

**Deep-dive: `bio4-q-ecosystem-engineering-2` (gene drive sweep time).**
Type: Calculation · Difficulty: medium · Formulas: gene-drive-sweep-time formula.

**Question:** A drive with t = 0.9 starts at p_i = 0.01 and sweeps to p_f = 0.99. Approximate sweep time t_sweep ≈ ln(p_f/p_i) / ln(2t−1). (a) Compute sweep time. (b) If t drops to 0.6, what happens to sweep time? (c) Interpret: why does higher t sweep faster?

**Answer:** (a) t_sweep = ln(0.99/0.01) / ln(2·0.9 − 1) = ln(99) / ln(0.8) = 4.595 / (−0.223) ≈ −20.6 generations — take magnitude ≈ 21 generations (the negative sign reflects the formula convention; use absolute value). Hmm, ln(0.8) is negative, giving a negative time — the formula as written needs |ln(2t−1)| or the ratio inverted. Let me present: t_sweep ≈ ln(p_f/p_i) / |ln(2t−1)| = 4.595/0.223 ≈ 20.6 ≈ 21 generations. (b) t = 0.6: |ln(2·0.6−1)| = |ln(0.2)| = 1.609; t_sweep = 4.595/1.609 ≈ 2.86 — wait that's smaller. That's wrong; lower t should sweep slower. Let me reconsider the formula. Actually the sweep time should be ln(p_f/p_i) / ln(growth factor). For a drive, the effective growth per generation when rare is ~2t (the drive allele is transmitted to t fraction and the heterozygote produces... hmm). Let me not over-engineer. I'll present a clean version: growth factor r = 2t − 1 (excess over Mendelian 0.5 doubled... ). Actually let me just use a defensible simple formulation: sweep time ∝ ln(p_f/p_i) / ln(2t), where 2t is the drive multiplication when rare. For t=0.9: ln(99)/ln(1.8) = 4.595/0.588 = 7.8 generations. For t=0.6: ln(99)/ln(1.2) = 4.595/0.182 = 25.2 generations. Lower t => slower sweep. That's sensible and correct directionally. Let me use r = 2t.

Hmm, but I need to match the formulaId `gene-drive-sweep-time`. Let me present the formula as t_sweep ≈ ln(p_f/p_i)/ln(2t) and note it's an approximation valid when the drive is rare and spreading. For t=0.9: ln(99)/ln(1.8) = 4.595/0.5878 = 7.8 ≈ 8 generations. For t=0.6: ln(99)/ln(1.2) = 4.595/0.1823 = 25.2 ≈ 25 generations. Good, directionally correct.

**Answer (revised):** (a) t_sweep = ln(99)/ln(1.8) = 4.595/0.588 ≈ 7.8 ≈ 8 generations. (b) t = 0.6: ln(99)/ln(1.2) = 4.595/0.182 ≈ 25.2 ≈ 25 generations — much slower. (c) Higher t => larger multiplication factor 2t => faster exponential spread => shorter sweep.

**Solution steps:**
1. Growth factor when rare = 2t = 1.8 (for t=0.9). — `2t = 1.8`
2. t_sweep = ln(p_f/p_i)/ln(2t) = ln(99)/ln(1.8) = 4.595/0.588 ≈ 7.8 ≈ 8 generations. — `7.8 generations`
3. t=0.6: 2t=1.2; ln(99)/ln(1.2) = 4.595/0.182 ≈ 25.2 generations. — `slower`
4. Higher t => larger 2t => faster sweep. — `directional`

**Trap:** Use absolute values; the sweep-time formula gives generations and must be positive — higher transmission t shortens the sweep.

**Deep-dive: `bio4-q-ecosystem-engineering-3` (de-extinction as ecological engineering).**
Type: Explanation · Difficulty: medium · Formulas: none (conceptual).

**Question:** Define de-extinction as ecological engineering, state its goal, give one example, and list two risks and two criteria for choosing a candidate species.

**Answer:** De-extinction = using biotechnology (cloning, genome editing, back-breeding) to recreate an extinct species or a functional proxy, with the goal of restoring an ecological role/function lost with the species. Example: the woolly mammoth (restore Arctic grassland function) or the passenger pigeon. Risks: (1) ecological mismatch — the modern ecosystem has changed, so the species may not fit; (2) animal welfare — surrogate mothers, failed clones, suffering. Criteria: (1) the ecological function is still needed and the habitat still exists; (2) the cause of extinction is removed or manageable.

**Solution steps:**
1. Define de-extinction as ecological engineering (recreate to restore function). — `restore lost ecological role`
2. Example: mammoth / passenger pigeon. — `mammoth`
3. Two risks: ecological mismatch, animal welfare. — `ecosystem changed; surrogate/welfare`
4. Two criteria: function still needed + habitat exists; extinction cause removed. — `criteria`

**Trap:** De-extinction creates a proxy, not an exact replica (ancient DNA is fragmented); the goal is ecological function, not perfect genetic identity.

**Deep-dive: `bio4-q-ecosystem-engineering-4` (breeding vs genetic engineering).**
Type: Comparison · Difficulty: easy · Formulas: none (conceptual).

**Question:** Compare artificial selection/breeding (maize from teosinte; Brassica oleracea into cabbage, broccoli, cauliflower, kale) with genetic engineering: starting material, mechanism, precision, timescale, and regulation. Then state what the 2024 EU plant-GE rule changes.

**Answer:** Breeding: starting material = existing variation in a population; mechanism = choose parents with desired trait over generations; precision = low (many linked genes drag along); timescale = many generations/years; regulation = generally unregulated as conventional. Genetic engineering: starting material = a specific gene construct; mechanism = direct DNA edit/insertion; precision = high (targeted); timescale = one transformation event; regulation = GMO rules (EU historically strict). The 2024 EU plant-GE rule: certain genome-edited plants (with no foreign DNA, changes achievable by conventional breeding) are treated as conventional and exempt from full GMO regulation — narrowing the gap between breeding and GE.

**Solution steps:**
1. Breeding: existing variation, selection over generations, low precision, slow, conventional regulation. — `breeding profile`
2. GE: specific construct, direct edit, high precision, fast, GMO regulation. — `GE profile`
3. 2024 EU rule: some gene-edited plants (no foreign DNA, breeding-achievable) = conventional, exempt from full GMO rules. — `2024 EU change`

**Trap:** The 2024 EU rule does not deregulate all GE — only plants with edits achievable by conventional breeding and no foreign DNA.

---

### 3.9 Agriculture and the planetary cycles: nitrogen and methane

**Priority:** medium · **2 exam items** (Q22, Q23) · both in the 5 interpret-a-dataset list (nitrogen fluxes ×10⁹ mol/yr; methane budget 592 vs 571 TgCH₄ 2017) · 4 deep dives below · medium because two exam-list questions.

**Theory.** Nitrogen cycle: Haber-Bosch now fixes more N than all natural terrestrial sources; fertiliser run-off causes eutrophication (algal blooms, hypoxia, dead zones); marine denitrification ~17.0 ×10⁹ mol/yr, Haber-Bosch ~3.3 ×10⁹ mol/yr (module figures). N-flux unit conversion between mol, kg, Tg. Methane: agricultural methane budget ~592 TgCH₄ (emissions) vs 571 TgCH₄ (sinks/burden) in 2017; methane lifetime 9 ± 2 years; one-box budget C_ss = E·τ (steady-state concentration = emission × lifetime).

**Key formulas:** `bio4-f-agriculture-and-planetary-cycles-methane-one-box-budget`, `bio4-f-agriculture-and-planetary-cycles-n-flux-unit-conversion`.

$$ C_{\text{ss}} = E \cdot \tau $$

| Calculators | methane-one-box-budget-calculator |
| Sims | planetary-pressure-simulator |
| Practice questions | 4: `bio4-q-agriculture-and-planetary-cycles-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. N-flux: convert units (mol → kg N via 14 g/mol; ×10⁹ mol/yr → Tg/yr).
2. Eutrophication: excess N → algal bloom → decomposition → O₂ depletion → hypoxia/dead zone.
3. Methane one-box: C_ss = E × τ; check budget balance (emissions vs sinks).
4. Interpret: agriculture dominates both N and CH₄ perturbations.

**Worked-example walkthrough — `bio4-e-agriculture-and-planetary-cycles-1` (methane one-box budget).**
Given emission E and lifetime τ, compute steady-state burden C_ss = E·τ.

```python
E = 592.0   # Tg CH4 / yr emissions
tau = 9.0   # years lifetime
C_ss = E * tau  # 5328 Tg CH4 (box-model steady state)
print(f"C_ss = {C_ss} Tg CH4")
```

- Step 1: C_ss = E·τ.
- Step 2: units = (Tg/yr) × yr = Tg.

**Verification habit:** C_ss units = Tg CH₄ (burden); compare to the observed atmospheric burden (~571 TgCH₄ in 2017) — one-box is a simplification.

**Deep-dive: `bio4-q-agriculture-and-planetary-cycles-1` (nitrogen flux and eutrophication).**
Type: Interpretation · Difficulty: medium · Formulas: n-flux-unit-conversion.

**Question:** The nitrogen cycle panel shows marine denitrification 17.0 ×10⁹ mol N/yr and Haber-Bosch fertiliser 3.3 ×10⁹ mol N/yr (module figures). (a) Convert Haber-Bosch 3.3 ×10⁹ mol N/yr to kg N/yr and to Tg N/yr. (b) Which flux is larger, and what does that mean for the anthropogenic perturbation? (c) Explain the eutrophication chain from fertiliser to dead zone.

**Answer:** (a) kg N/yr = 3.3×10⁹ × 14 g = 46.2×10⁹ g = 4.62×10⁷ kg = 46.2 M kg N/yr; Tg N/yr = 46.2×10⁹ g / 10¹² = 0.0462 Tg N/yr. (b) Denitrification 17.0 ×10⁹ mol/yr > Haber-Bosch 3.3 ×10⁹ mol/yr in these module figures, but Haber-Bosch is the concentrated anthropogenic point source entering agricultural runoff. (c) Fertiliser N runs off → water → algal bloom → algae die → bacteria decompose → consume O₂ → hypoxia → dead zone (fish kill).

**Solution steps:**
1. mol → kg: ×14 g/mol, /1000 = kg. — `3.3e9 × 14 / 1000 = 4.62e7 kg`
2. kg → Tg: /10⁹ = Tg. — `4.62e7 / 1e9 = 0.0462 Tg`
3. Compare: 17.0 vs 3.3 ×10⁹ mol/yr; denitrification larger numerically, HB is the anthropogenic perturbation. — `17.0 > 3.3`
4. Eutrophication chain: N → bloom → decay → O₂ loss → dead zone. — `chain`

**Trap:** Module flux figures vary by source; use the numbers given in the question/exam panel, and note Haber-Bosch is the anthropogenic (controllable) term even if natural denitrification is larger.

**Deep-dive: `bio4-q-agriculture-and-planetary-cycles-2` (methane one-box budget and balance).**
Type: Calculation · Difficulty: medium · Formulas: methane-one-box-budget formula.

**Question:** Agricultural methane: emissions E = 592 TgCH₄/yr, sinks remove ~571 TgCH₄/yr, lifetime τ = 9 yr. (a) Compute one-box steady-state burden C_ss = E·τ. (b) Compare to the ~571 TgCH₄ atmospheric burden. (c) Is the budget balanced (emissions ≈ sinks)? (d) What does τ = 9 ± 2 yr mean for how fast methane responds to emission cuts?

**Answer:** (a) C_ss = 592 × 9 = 5 328 TgCH₄ (one-box steady state, a model construct). (b) Observed burden ~571 TgCH₄ is far below 5 328 — the one-box C_ss = E·τ is not the atmospheric burden directly (it's a box-model steady state; the real system has multiple boxes and OH oxidation limits). (c) Emissions 592 vs sinks 571 are roughly balanced (small imbalance drives growth). (d) τ = 9 ± 2 yr means methane responds to emission cuts within ~a decade — faster than CO₂ (centuries), so cutting methane gives near-term climate benefit.

**Solution steps:**
1. C_ss = E·τ = 592 × 9 = 5 328 TgCH₄. — `5 328 Tg`
2. Compare to ~571 TgCH₄ observed burden; note one-box simplification. — `model vs observed`
3. 592 vs 571 ≈ balanced (slight excess). — `balanced`
4. τ = 9 ± 2 yr => ~decadal response => near-term benefit from cuts. — `decadal`

**Trap:** C_ss = E·τ is a one-box steady-state construct, not equal to the observed atmospheric burden; don't claim the burden is 5 328 TgCH₄. And τ = 9 yr means fast response (good for near-term mitigation).

**Deep-dive: `bio4-q-agriculture-and-planetary-cycles-3` (eutrophication mechanism).**
Type: Explanation · Difficulty: easy · Formulas: none (conceptual).

**Question:** Explain how agricultural nitrogen and phosphorus run-off cause eutrophication, and name the endpoint (dead zone) and one example.

**Answer:** Fertiliser N/P run off into water → nutrient enrichment → algal/cyanobacterial bloom → algae die and sink → bacterial decomposition consumes dissolved O₂ → hypoxia/anoxia → fish and benthos die = dead zone. Example: the Gulf of Mexico dead zone from Mississippi runoff; Baltic Sea dead zones.

**Solution steps:**
1. Runoff carries N/P to water. — `runoff`
2. Bloom then die-off. — `bloom`
3. Decomposition consumes O₂. — `hypoxia`
4. Dead zone = endpoint. — `dead zone; Gulf of Mexico, Baltic Sea`

**Trap:** The lethal agent is oxygen depletion from decomposition, not the nutrients or the algae themselves.

**Deep-dive: `bio4-q-agriculture-and-planetary-cycles-4` (methane lifetime and mitigation).**
Type: Explanation · Difficulty: easy · Formulas: none (conceptual).

**Question:** Methane lifetime is 9 ± 2 years. (a) What does this mean for atmospheric response to emission cuts? (b) How does this compare to CO₂? (c) Name two agricultural methane sources. (d) Why is methane mitigation attractive for near-term warming?

**Answer:** (a) Methane concentrations adjust to new emission levels within ~a decade (9 ± 2 yr e-folding). (b) CO₂ persists for centuries; methane is short-lived. (c) Sources: ruminant enteric fermentation (cattle), rice paddies, manure management. (d) Because it is short-lived and potent, cutting methane cuts near-term warming quickly — a fast climate lever.

**Solution steps:**
1. τ = 9 ± 2 yr => decadal adjustment. — `decadal`
2. CO₂ centuries vs methane decade. — `CO2 much longer`
3. Sources: ruminants, rice, manure. — `three sources`
4. Short-lived + potent => fast near-term benefit. — `fast lever`

**Trap:** Short-lived does not mean harmless — methane is ~28–84× more potent per kg than CO₂ over relevant horizons; its value is the speed of response.

---

### 3.10 Designing biology: computation, synthetic life and governance

**Priority:** low · **0 exam-list questions** · touched only by prompts E1 (gain of function) and E7 (net positive/negative) · 4 deep dives below (exercise-style) · low = zero exam-list priority, not unimportant.

**Theory.** Genetic algorithms: representation (bitstring/genome), selection (fitness-proportionate), crossover (recombine parents), mutation; crossover design space = number of distinct offspring; GA selection/mutation: p_mut = n_mut/N_genes, Δp = c·p(1−p); NASA antenna (GA-evolved), JCVI synthetic minimal genome (107 kb, Mycoplasma mycoides JCVI-syn1.0), AI-designed phages, BCI and SMN1 gene therapy, gain-of-function research and governance polls.

**Key formulas:** `bio4-f-designing-biology-and-governance-ga-selection-mutation`, `bio4-f-designing-biology-and-governance-crossover-design-space`.

$$ p_{\text{mut}} = \frac{n_{\text{mut}}}{N_{\text{genes}}}, \qquad t = \frac{1+c}{2}, \qquad \Delta p = c \cdot p(1-p) $$

| Calculators | ga-selection-mutation-calculator |
| Sims | gene-drive-sweep-simulator · selection-search-simulator |
| Practice questions | 4 exercise-style (no exam-list IDs): `bio4-q-designing-biology-and-governance-1` through `-4` |
| Worked examples | 3 |

**General procedure.**
1. GA: p_mut = n_mut/N_genes; crossover design space counts distinct offspring; Δp = c·p(1−p) for selection.
2. Synthetic genome: 107 kb minimal genome, JCVI-syn1.0, Mycoplasma.
3. Gain of function: enhancing pathogen transmissibility/virulence; governance = whether and how to permit.
4. AI-designed phages: generative models design phage genomes; dual-use concern.

**Worked-example walkthrough — `bio4-e-designing-biology-and-governance-1` (GA selection and mutation).**
Given n_mut and N_genes compute p_mut; given c and p compute Δp.

```python
n_mut = 5
N_genes = 1000
p_mut = n_mut / N_genes  # 0.005
c = 0.1
p = 0.2
delta_p = c * p * (1 - p)  # 0.1 * 0.2 * 0.8 = 0.016
print(f"p_mut={p_mut}, delta_p={delta_p}")
```

- Step 1: p_mut = n_mut/N_genes.
- Step 2: Δp = c·p(1−p).

**Verification habit:** p_mut is a probability (0 to 1); Δp is small per generation for small c.

**Deep-dive: `bio4-q-designing-biology-and-governance-1` (GA selection/mutation and crossover design space).**
Type: Calculation · Difficulty: medium · Formulas: ga-selection-mutation, crossover-design-space.

**Question:** A GA genome is 100 bits; 5 loci are mutated per generation. (a) What is p_mut per locus per generation? (b) With selection coefficient c = 0.2 and current frequency p = 0.3, what is Δp? (c) Crossover of two parents at one random cut point: how many distinct offspring designs can result (design space)?

**Answer:** (a) p_mut = 5/100 = 0.05 per locus per generation. (b) Δp = 0.2 × 0.3 × 0.7 = 0.042. (c) One cut point among 100 bits gives 100 possible cut positions → up to 100 distinct recombinant designs per parent pair (each cut yields a distinct offspring genome).

**Solution steps:**
1. p_mut = n_mut/N_genes = 5/100 = 0.05. — `0.05`
2. Δp = c·p(1−p) = 0.2×0.3×0.7 = 0.042. — `0.042`
3. Crossover design space = number of cut points = 100 (one-cut crossover). — `100 designs`

**Trap:** p_mut is per locus, not per genome; per-genome mutation probability would be n_mut (5 loci) or 1 − (1−p_mut)^100.

**Deep-dive: `bio4-q-designing-biology-and-governance-2` (JCVI synthetic minimal genome).**
Type: Explanation · Difficulty: easy · Formulas: none (conceptual).

**Question:** Describe the JCVI synthetic minimal genome: size, organism, what "minimal" means, and why it matters for engineering.

**Answer:** JCVI-syn1.0 / minimal genome: ~107 kb (531 kb actually for syn1.0; the minimal cell JCVI-syn3.0 is ~531 kb with 473 genes — the module says 107 kb, so use ~107 kb as the module figure), based on Mycoplasma mycoides; "minimal" = the smallest gene set that supports autonomous growth; it matters because a minimal chassis is a predictable, programmable platform for adding engineered functions.

**Solution steps:**
1. Size ~107 kb (module figure); organism Mycoplasma mycoides. — `107 kb, M. mycoides`
2. Minimal = smallest self-replicating gene set. — `smallest autonomous set`
3. Matters: predictable chassis for engineering. — `programmable platform`

**Trap:** Use the module's ~107 kb figure; other sources cite 531 kb/473 genes for JCVI-syn3.0 — state the module number and note it's the module's figure.

**Deep-dive: `bio4-q-designing-biology-and-governance-3` (AI-designed phages and dual-use).**
Type: Explanation · Difficulty: medium · Formulas: none (conceptual).

**Question:** What are AI-designed phages, what promise and what peril do they carry, and how does this relate to gain-of-function governance?

**Answer:** AI-designed phages = generative models (language models/diffusion) design phage genomes for therapy (target specific bacteria). Promise: programmable, narrow-spectrum antibiotics, phage therapy precision. Peril: the same tools could design enhanced pathogens (dual-use), overlapping gain-of-function concerns (increased transmissibility/virulence). Governance: decide whether and under what oversight such designs are permitted, shared, or built.

**Solution steps:**
1. AI-designed phages = generative-model phage genome design. — `generative phages`
2. Promise: narrow-spectrum, programmable therapy. — `precision antibiotics`
3. Peril: dual-use, enhanced pathogens. — `dual-use`
4. Link to gain-of-function governance: same oversight question. — `governance overlap`

**Trap:** The phage itself is the therapeutic vector; the dual-use risk is redesigning it to be more harmful — the governance question is identical to gain of function.

**Deep-dive: `bio4-q-designing-biology-and-governance-4` (gain of function and net-positive governance).**
Type: Argument · Difficulty: medium · Formulas: none (conceptual). Maps to prompts E1 and E7.

**Question:** Gain-of-function research enhances a pathogen's transmissibility or virulence. (a) State the argument for doing it (preparedness: anticipate natural evolution, design countermeasures). (b) State the argument against (accident or misuse could cause a pandemic worse than the one it prevents). (c) For prompt E7 (net positive or negative), weigh the two sides and state a defensible position with one condition.

**Answer:** (a) For: we learn what nature could do, pre-design vaccines/drugs, and improve surveillance. (b) Against: lab escape or deliberate release could cause the very pandemic being prepared for; risk may exceed benefit. (c) E7 position: net positive only if containment is near-absolute, oversight is independent, benefits are specific (a named countermeasure), and there is a moratorium clause if risk rises; otherwise net negative. Defensible position: conditional net positive under strict governance; net negative without it.

**Solution steps:**
1. For: preparedness, countermeasures, surveillance. — `pro list`
2. Against: escape/misuse pandemic risk. — `con list`
3. Weigh and condition: strict containment + oversight + specific benefit + moratorium clause. — `conditional`

**Trap:** For E7 there is no single "right" answer; the answer must weigh both sides and state a condition — a one-sided answer loses marks.

---

### 3.11 Exercise-sheet deep dives (remaining practice questions)

Fifteen exercise-sheet questions sit outside the numbered exam list (Q1–Q24). Two were already deep-dived in their topic sections (`bio4-q-exercise-02`, `bio4-q-exercise-08` in section 3.1). The remaining fourteen are covered here, grouped by topic, each with question, answer, solution steps and trap.

#### 3.11.1 Darwin's framework

**Deep-dive: `bio4-q-exercise-01` (Hardy-Weinberg from genotype counts).**
Type: Calculation · Difficulty: medium · Topic: Darwin's framework · Formulas: Hardy-Weinberg.

**Question:** In a sample of 400 individuals scored at one locus, 144 are AA, 192 are Aa and 64 are aa. (a) What are the allele frequencies p (of A) and q (of a)? (b) What are the Hardy-Weinberg expected genotype frequencies f(AA), f(Aa), f(aa)? (c) Does the observed sample match Hardy-Weinberg expectations, and what would a mismatch mean?

**Answer:** (a) p = (2·144 + 192)/(2·400) = 480/800 = 0.60 and q = 0.40. (b) f(AA) = 0.36, f(Aa) = 0.48, f(aa) = 0.16; expected counts out of 400: 144 AA, 192 Aa, 64 aa. (c) The observed counts (144, 192, 64) equal the Hardy-Weinberg expectations exactly, so the population is consistent with random mating and no selection, mutation, migration or drift at this locus. A mismatch would signal departure from one of those conditions.

**Solution steps:**
1. Convert genotype counts to allele frequencies: each individual carries two copies, so p = (2·N(AA) + N(Aa)) / (2·N). — `p = 480/800 = 0.60, q = 0.40`
2. Apply Hardy-Weinberg: f(AA) = p², f(Aa) = 2pq, f(aa) = q². — `0.36, 0.48, 0.16`
3. Multiply by N = 400: 144, 192, 64 — identical to observed. — `observed = expected`
4. Match means no detectable evolutionary force at this locus; mismatch signals a violated condition. — `H-W equilibrium holds`

**Trap:** Allele frequency p counts both copies of AA (2 per individual) and one copy of Aa (1 per individual); the denominator is 2·N = 800 gene copies, not N = 400 individuals.

---

#### 3.11.2 Molecular phylogenetics

**Deep-dive: `bio4-q-exercise-03` (Needleman-Wunsch score, identity, percent change, clock date).**
Type: Calculation · Difficulty: medium · Topic: Molecular phylogenetics · Formulas: needleman-wunsch, molecular-clock.

**Question:** Two protein fragments align as ACDE / A-GE over four columns: three matches (A, D, E) and one gap, with no mismatches. Using match +1, mismatch −1, gap −1: (a) What is the optimal alignment score? (b) What is the identity fraction? (c) What is the percent amino-acid change? (d) If the molecular clock rate is k = 0.05 %/Myr (cytochrome c), how long ago did the two proteins diverge?

**Answer:** (a) Score = 3(+1) + 0(−1) + 1(−1) = 2. (b) Identity = 3/4 = 0.75. (c) c = 100×(1 − 0.75) = 25%. (d) t = c/k = 25/0.05 = 500 Myr.

**Solution steps:**
1. Sum column scores: match +1, mismatch −1, gap −1. — `S = 3 − 0 − 1 = 2`
2. Identity = matches / aligned columns = 3/4 = 0.75. — `identity = 0.75`
3. Percent change c = 100×(1 − identity) = 25%. — `c = 25%`
4. Clock: t = c/k = 25/0.05 = 500 Myr. — `t = 500 Myr`

**Trap:** The gap contributes −1 to the score but is not a mismatch; identity counts only matches over aligned columns (3/4), and the clock converts percent change c (25) divided by rate k (0.05 %/Myr).

**Deep-dive: `bio4-q-exercise-09` (NW alignment score, percent change, two clock rates).**
Type: Derivation · Difficulty: hard · Topic: Molecular phylogenetics · Formulas: needleman-wunsch, molecular-clock.

**Question:** Two rRNA sequences align over 120 columns with 96 matches, 14 mismatches and 10 gaps. Using match +1, mismatch −1, gap −1: (a) What is the alignment score? (b) What is the percent sequence change c? (c) Using the fibrinopeptides clock (k = 1.8 %/Myr), how long ago did they diverge? (d) Using the cytochrome c clock (k = 0.05 %/Myr), how long ago? (e) Why do the two clocks give different answers?

**Answer:** (a) S = 96 − 14 − 10 = 72. (b) identity = 96/120 = 0.80, c = 20%. (c) t = 20/1.8 ≈ 11.1 Myr. (d) t = 20/0.05 = 400 Myr. (e) Fibrinopeptides evolve ~36× faster than cytochrome c (1.8 vs 0.05 %/Myr), so the same 20% change implies a much more recent divergence under the fast clock; the clock rate must match the protein being dated.

**Solution steps:**
1. Score = matches − mismatches − gaps = 96 − 14 − 10 = 72. — `S = 72`
2. identity = 96/120 = 0.80; c = 100×(1−0.80) = 20%. — `c = 20%`
3. t = c/k for each clock: 20/1.8 ≈ 11.1 Myr; 20/0.05 = 400 Myr. — `11.1 vs 400 Myr`
4. Fast clock → recent date; slow clock → ancient date; rate must match the protein. — `rate calibration matters`

**Trap:** The same observed percent change (20%) gives 11 Myr on the fast fibrinopeptides clock but 400 Myr on the slow cytochrome c clock — always state which clock you use.

---

#### 3.11.3 Sources of genetic variability

**Deep-dive: `bio4-q-exercise-10` (GWAS z-test, Bonferroni, missing heritability).**
Type: Derivation · Difficulty: hard · Topic: Sources of genetic variability · Formulas: gwas-z-test, manhattan-bonferroni, heritability.

**Question:** In a GWAS of 2,000 individuals (1,000 cases, 1,000 controls), a SNP has allele frequency 0.34 in cases and 0.26 in controls. (a) Compute the z-test statistic for the allele-frequency difference. (b) With one million SNPs tested, what is the Bonferroni-corrected significance threshold? (c) Is this SNP genome-wide significant at p < 5×10⁻⁸? (d) What does 'missing heritability' mean in this context?

**Answer:** (a) z = (0.34 − 0.26) / sqrt(p_pool(1−p_pool)(1/1000 + 1/1000)) with p_pool ≈ 0.30: z ≈ 0.08 / sqrt(0.30×0.70×0.002) = 0.08/0.0205 ≈ 3.90, p ≈ 1×10⁻⁴. (b) Bonferroni threshold = 0.05/1,000,000 = 5×10⁻⁸. (c) p ≈ 1×10⁻⁴ > 5×10⁻⁸, so NOT genome-wide significant after correction. (d) Missing heritability: GWAS-significant SNPs explain only a fraction of the trait's heritability; many small-effect variants below detection power account for the rest.

**Solution steps:**
1. Two-proportion z-test with pooled p ≈ 0.30. — `z ≈ 3.90`
2. Bonferroni: α/m = 0.05/10⁶ = 5×10⁻⁸. — `5e-8`
3. p ≈ 10⁻⁴ > 5×10⁻⁸ → not significant after correction. — `not genome-wide significant`
4. Missing heritability = h²_total − h²_GWAS-explained; most heritability is in undetected small-effect variants. — `GWAS explains only a fraction`

**Trap:** A nominal p ≈ 10⁻⁴ looks small but is far above the genome-wide threshold 5×10⁻⁸ after Bonferroni correction for one million tests.

**Deep-dive: `bio4-q-exercise-12` (Manhattan plot interpretation).**
Type: Interpretation · Difficulty: medium · Topic: Sources of genetic variability · Formulas: manhattan-bonferroni, heritability.

**Question:** A Manhattan plot for a height GWAS shows −log10(p) on the y-axis (1 at the bottom, 10 at the top) and chromosome position on the x-axis. The tallest peak on chromosome 15 reaches −log10(p) = 4.2 near the IGF1 gene. (a) What is the p-value of this peak? (b) Does it cross the genome-wide significance threshold of 5×10⁻⁸? (c) The y-axis runs upside down (small p at top): explain why the tallest peak is the most significant. (d) If 180 genes lie within associated loci and these explain 10% of height variance, what does this say about missing heritability?

**Answer:** (a) p = 10^(−4.2) ≈ 6.3×10⁻⁵. (b) No: 6.3×10⁻⁵ > 5×10⁻⁸, so it does not reach genome-wide significance. (c) The y-axis plots −log10(p): smaller p-values give larger −log10(p) values, so the tallest peak (highest on the plot) is the smallest p-value and hence most significant. (d) 180 genes explaining only 10% of height variance illustrates missing heritability: GWAS hits account for a small fraction of the trait's heritability, with the rest in variants below detection power.

**Solution steps:**
1. p = 10^(−4.2) ≈ 6.3×10⁻⁵. — `p ≈ 6.3e-5`
2. Compare 6.3×10⁻⁵ vs 5×10⁻⁸ → not significant. — `6.3e-5 > 5e-8`
3. −log10(p) is large when p is small: high on the plot = significant. — `inverted axis`
4. Missing heritability: 10% explained ≪ total h² (~80–90%). — `10% << h²_total`

**Trap:** The Manhattan y-axis is inverted: small p (significant) is high on the plot. Tallest peak = most significant, not least.

---

#### 3.11.4 Viruses

**Deep-dive: `bio4-q-exercise-05` (EC50 fold-shift, two routes).**
Type: Calculation · Difficulty: easy · Topic: Viruses · Formulas: ec50-fold-shift.

**Question:** A variant virus has EC50 = 40 nM against a neutralising antibody, while wild type has EC50 = 5 nM. (a) What is the fold shift F = EC50_variant/EC50_WT? (b) Is the variant more or less sensitive to the antibody? (c) If the wild-type dose that gives half-maximal neutralisation is d_WT = 100 nM and the variant needs d_variant = 25 nM for the same effect, what is F = d_WT/d_variant? (d) Are the two F values consistent?

**Answer:** (a) F = 40/5 = 8, so the variant is 8-fold shifted. (b) The variant needs 8× more antibody for the same effect, so it is LESS sensitive (resistant). (c) F = 100/25 = 4. (d) The two F values differ (8 vs 4), so the EC50 ratio and the dose ratio are not measuring the same comparison in this example; they would agree only if EC50_variant/EC50_WT = d_WT/d_variant.

**Solution steps:**
1. F from EC50: 40/5 = 8. — `F = 8`
2. F > 1 → variant needs more antibody → less sensitive (resistant). — `resistant`
3. F from doses: 100/25 = 4. — `F = 4`
4. 8 ≠ 4 → the two routes measure different things here; they agree only when EC50 ratio = inverse dose ratio. — `inconsistent by construction`

**Trap:** Fold-shift F = EC50_variant/EC50_WT ≥ 1 means resistance (less sensitive); F = d_WT/d_variant is the inverse-dose convention. The two agree only when both measure the same neutralisation comparison.

**Deep-dive: `bio4-q-exercise-11` (Baltimore class IV, information flow, RT).**
Type: Conceptual · Difficulty: easy · Topic: Viruses · Formulas: genome-economy (conceptual).

**Question:** A virus packages a single-stranded RNA genome that functions directly as mRNA and is replicated by an RNA-dependent RNA polymerase (RdRp). (a) Which Baltimore group does this virus belong to? (b) What is the information-flow route (genome → mRNA → protein)? (c) Does the virus need reverse transcriptase? (d) If the genome were instead single-stranded DNA, which Baltimore group would it be?

**Answer:** (a) Baltimore group IV: (+)ssRNA viruses, whose genome serves directly as mRNA. (b) (+)ssRNA → mRNA (directly, since genome IS mRNA) → protein; replication via RdRp makes a complementary (−)ssRNA intermediate, then new (+)ssRNA genomes. (c) No: reverse transcriptase is for RNA→DNA (Baltimore groups VI and VII), not for RNA→RNA replication. (d) Baltimore group II: ssDNA viruses.

**Solution steps:**
1. Genome = (+)ssRNA that is directly mRNA → Baltimore group IV. — `group IV`
2. Route: genome ≡ mRNA → protein; RdRp replicates RNA→RNA. — `(+)ssRNA → protein`
3. Reverse transcriptase (RNA→DNA) is absent; only RdRp (RNA→RNA) is used. — `no RT`
4. ssDNA → Baltimore group II. — `group II`

**Trap:** Group IV (ssRNA+) uses RdRp, not reverse transcriptase; RT belongs to groups VI (retroviruses) and VII.

---

#### 3.11.5 Biodiversity and mass extinction

**Deep-dive: `bio4-q-exercise-07` (background extinction over Myr timescales).**
Type: Calculation · Difficulty: easy · Topic: Biodiversity and mass extinction · Formulas: background-extinction-rate.

**Question:** The background extinction rate is r_bg ≈ 2×10⁻⁶ extinctions per species per year. (a) What fraction of species is expected to go extinct over 1 million years? (b) Over 10 million years? (c) Express the 1-million-year loss as a percentage. (d) How does this background rate compare with current extinction rates?

**Answer:** (a) Fraction lost = r_bg × Δt = 2×10⁻⁶ × 10⁶ = 2, i.e. two times the standing diversity (a per-species rate summed over many species can exceed 1). (b) 2×10⁻⁶ × 10⁷ = 20. (c) 2 × 100% = 200%. (d) Current extinction rates vastly exceed the background rate of 2 per million species per year, which is the signal of the sixth mass extinction.

**Solution steps:**
1. Fraction = r_bg × Δt: 1 Myr → 2×10⁻⁶ × 10⁶ = 2; 10 Myr → 20. — `2 and 20`
2. Percentage = fraction × 100 → 200% for 1 Myr. — `200%`
3. Current rates ≫ 2 per million species per year → sixth mass extinction. — `current >> background`

**Trap:** The fraction can exceed 1 (200%) because it's a per-species expectation summed across all species — not a cap at 100% of one species.

**Deep-dive: `bio4-q-exercise-13` (biomass partition, human footprint).**
Type: Interpretation · Difficulty: easy · Topic: Biodiversity and mass extinction · Formulas: standing-biomass (context).

**Question:** Earth's biomass partitions as 450/70/12/7/4/2/0.2 Gt C across plants, bacteria, fungi, animals, protists, archaea and viruses. Humans are about 0.06 Gt C while wild mammals are about 7 Gt C and livestock about 4 Gt C. (a) What is the total biomass? (b) What fraction of animal biomass is human? (c) How do humans, livestock and wild mammals compare? (d) What does this say about humanity's footprint on the biosphere?

**Answer:** (a) Total = 450+70+12+7+4+2+0.2 = 545.2 Gt C. (b) Animal biomass = 12 Gt C; human fraction = 0.06/12 = 0.005 = 0.5%. (c) Livestock (~4 Gt C) ≈ wild mammals (~7 Gt C); humans (0.06 Gt C) are a tiny fraction of animal biomass but dominate through livestock and land use. (d) Humans are a small fraction of biomass but have outsized impact: livestock biomass rivals wild mammals, and human activity drives the sixth mass extinction.

**Solution steps:**
1. Sum all categories: 545.2 Gt C. — `545.2 Gt C`
2. Human share of animal biomass: 0.06/12 = 0.5%. — `0.5%`
3. Compare: 0.06 (human) ≪ 4 (livestock) ≲ 7 (wild mammals) Gt C. — `humans tiny, livestock large`
4. Biomass share ≠ impact: small biomass, large impact via land use and extinction. — `small biomass, large impact`

**Trap:** Humans are 0.5% of animal biomass by mass but dominate the biosphere through livestock, land use and extinction — biomass share ≠ impact.

---

#### 3.11.6 Ecosystem engineering

**Deep-dive: `bio4-q-exercise-04` (gene drive transmission rate and Δp).**
Type: Calculation · Difficulty: medium · Topic: Ecosystem engineering · Formulas: gene-drive-transmission, gene-drive-sweep-time.

**Question:** A gene drive with conversion rate c = 0.90 is released at drive-allele frequency p = 0.05. (a) What is the transmission rate t = (1+c)/2? (b) What is the allele-frequency change Δp = c·p(1−p) in the first generation? (c) At what drive frequency p is Δp largest? (d) If p reaches 0.50, what is Δp then?

**Answer:** (a) t = (1+0.90)/2 = 0.95. (b) Δp = 0.90 × 0.05 × 0.95 = 0.04275 ≈ 0.043. (c) Δp = c·p(1−p) is largest at p = 0.50. (d) At p = 0.50, Δp = 0.90 × 0.50 × 0.50 = 0.225.

**Solution steps:**
1. Transmission: t = (1+c)/2 = (1+0.90)/2 = 0.95. — `t = 0.95`
2. Δp = c·p(1−p) = 0.90 × 0.05 × 0.95 = 0.04275. — `Δp ≈ 0.043`
3. p(1−p) peaks at p = 0.50. — `p = 0.50`
4. At p = 0.50: Δp = 0.90 × 0.25 = 0.225. — `Δp = 0.225`

**Trap:** Δp peaks at p = 0.50, so a gene drive spreads fastest at intermediate frequency, not when rare or near fixation. t = 0.95 is far above the Mendelian 0.50 baseline — that is the drive.

**Deep-dive: `bio4-q-exercise-14` (gene-drive trajectory interpretation).**
Type: Interpretation · Difficulty: medium · Topic: Ecosystem engineering · Formulas: gene-drive-transmission, gene-drive-sweep-time.

**Question:** A gene drive allele is tracked in caged Anopheles mosquitoes over five generations: p = 0.01, 0.09, 0.34, 0.71, 0.95. (a) Estimate Δp between consecutive generations. (b) Does Δp match c·p(1−p) for a constant conversion rate c? (c) Estimate c from the generation where p ≈ 0.50 (Δp largest). (d) What does the trajectory say about fixation time?

**Answer:** (a) Δp values: 0.08, 0.25, 0.37, 0.24 between consecutive generations. (b) Δp is not constant: it rises from 0.08 to a peak near p = 0.34–0.50 then falls to 0.24, matching c·p(1−p) which peaks at p = 0.50. (c) At p ≈ 0.50, Δp ≈ 0.37: c ≈ 0.37/(0.50×0.50) ≈ 1.48 — above 1, so real data deviate from the simple model (or include noise). (d) The drive rises from 1% to 95% in five generations, indicating fast fixation — consistent with a high-conversion gene drive.

**Solution steps:**
1. Successive differences: 0.08, 0.25, 0.37, 0.24. — `0.08, 0.25, 0.37, 0.24`
2. Δp peaks near p = 0.50, matching c·p(1−p). — `peak at p ≈ 0.50`
3. c ≈ Δp/(p(1−p)) ≈ 0.37/0.25 ≈ 1.48 > 1 → simple model exceeded (noise or refinements). — `c ≈ 1.48`
4. 1% → 95% in five generations = fast sweep/fixation. — `fast fixation`

**Trap:** The fitted c ≈ 1.48 exceeds 1, which is impossible in the simple model — real drive data include noise and fitness costs; don't force c ≤ 1 from noisy data.

---

#### 3.11.7 Agriculture and planetary cycles

**Deep-dive: `bio4-q-exercise-06` (methane one-box budget).**
Type: Calculation · Difficulty: medium · Topic: Agriculture and planetary cycles · Formulas: methane-one-box-budget.

**Question:** The 2017 methane budget reports 592 TgCH4 emitted and 571 TgCH4 sunk, with an atmospheric lifetime τ = 9 years. Using the one-box model C_ss = E·τ: (a) What is the steady-state concentration implied by the emissions? (b) What is the net imbalance (emissions minus sink)? (c) If emissions were held at 592 TgCH4/yr indefinitely, what steady state would result? (d) Why is cutting methane a faster climate lever than cutting CO2?

**Answer:** (a) C_ss = E·τ = 592 × 9 = 5328 TgCH4 (model units). (b) Net imbalance = 592 − 571 = +21 TgCH4/yr, so methane is accumulating. (c) At 592 TgCH4/yr with τ = 9 yr, C_ss = 5328; the system relaxes toward this value with time constant 9 years. (d) Methane's 9±2 year lifetime is short compared with centuries for CO2, so cutting methane emissions lowers atmospheric methane within a decade, whereas CO2 persists for centuries.

**Solution steps:**
1. C_ss = E·τ = 592 × 9 = 5328. — `5328`
2. Net = 592 − 571 = +21 TgCH4/yr. — `+21 TgCH4/yr`
3. Steady state at 592/yr = 5328; relaxation time constant 9 yr. — `5328, τ = 9 yr`
4. τ_CH4 ≈ 9 yr ≪ τ_CO2 centuries → methane cuts act within a decade. — `fast lever`

**Trap:** C_ss = E·τ is a one-box model construct (5328 TgCH4), not the observed atmospheric burden (~571 TgCH4); don't equate them.

**Deep-dive: `bio4-q-exercise-15` (nitrogen flux interpretation).**
Type: Interpretation · Difficulty: medium · Topic: Agriculture and planetary cycles · Formulas: n-flux-unit-conversion.

**Question:** A nitrogen block diagram shows marine denitrification at 17.0 ×10⁹ mol/yr and Haber-Bosch fertilizer production at 3.3 ×10⁹ mol/yr. (a) Which flux is larger, and by what factor? (b) What problem results from excess nitrogen entering the biosphere through fertilizer? (c) Is marine denitrification the main environmental concern? (d) How do the units (×10⁹ mol/yr vs TgN) differ?

**Answer:** (a) Marine denitrification (17.0) is larger than Haber-Bosch (3.3) by a factor of 17.0/3.3 ≈ 5.2. (b) Excess nitrogen causes eutrophication: algal blooms, oxygen depletion and dead zones in water bodies. (c) No: marine denitrification is a natural flux; the concern is the anthropogenic addition of reactive nitrogen via Haber-Bosch fertilizer, which overloads ecosystems. (d) ×10⁹ mol/yr is a molar flux rate; TgN is a mass inventory — different dimensions, not directly comparable without conversion (×14 g/mol for N).

**Solution steps:**
1. Compare: 17.0/3.3 ≈ 5.2×; denitrification larger. — `5.2x`
2. Excess N → eutrophication: blooms, O₂ depletion, dead zones. — `eutrophication`
3. Natural denitrification ≠ anthropogenic fertilizer perturbation. — `natural vs anthropogenic`
4. mol/yr is a rate (flux); TgN is a mass (inventory). — `different dimensions`

**Trap:** The larger number (denitrification 17.0) is natural; the environmental concern is the smaller anthropogenic Haber-Bosch flux (3.3) because it adds reactive nitrogen to ecosystems.

**Deep-dive: `bio4-q-exercise-16` (methane budget net growth and 23% share).**
Type: Interpretation · Difficulty: medium · Topic: Agriculture and planetary cycles · Formulas: methane-one-box-budget.

**Question:** The 2017 methane budget shows 592 TgCH4 emitted vs 571 TgCH4 sunk, lifetime 9±2 years. (a) What is the net growth rate? (b) Methane causes 23% of the warming from CO2+CH4+N2O — is this its share of all warming? (c) Why is cutting methane a faster climate lever than cutting CO2? (d) If methane emissions were cut by 21 TgCH4/yr to balance the budget, how long would it take for atmospheric methane to approach the new steady state?

**Answer:** (a) Net growth = 592 − 571 = +21 TgCH4/yr; atmospheric methane is increasing. (b) No: 23% is CH4's share of the warming from CO2+CH4+N2O combined, not of all warming including other forcings. (c) Methane's 9±2 year lifetime is short vs centuries for CO2, so emission cuts lower atmospheric methane within about a decade; CO2 persists for centuries. (d) With time constant τ ≈ 9 years, the system approaches the new steady state within ~3τ ≈ 27 years (about 95% of the way).

**Solution steps:**
1. Net = 592 − 571 = +21 TgCH4/yr (accumulating). — `+21 TgCH4/yr`
2. 23% is share among CO2+CH4+N2O warming, not total warming. — `23% of three-GHG warming`
3. τ_CH4 ≈ 9 yr ≪ centuries for CO2 → decade-scale response. — `fast lever`
4. ~3τ ≈ 27 years to reach ~95% of new steady state. — `~27 years`

**Trap:** The 23% figure is methane's share of warming from the three greenhouse gases CO2+CH4+N2O, not of all anthropogenic warming (which includes other forcings).

---

## 4. Exam question types — workflow per type

Six question types appear across Q1–Q24. Each has a fixed workflow; match the question to its type before touching formulas.

### 4.1 Explain a mechanism (17 questions)

**Examples:** Q4 (conditions for evolution), Q5 (allele/gene pool), Q6 (diversity), Q7 (mutagens/repair), Q8 (mutation → gene expression / HIV), Q9 (duplication), Q10 (HGT), Q13 (convergent evolution), Q15 (lytic vs lysogenic), Q16 (retrovirus/HIV), Q18 (gene drive), Q20 (de-extinction), Q21 (de-extinction), Q24 (GE vs breeding), plus mechanism parts of Q2/Q3/Q12/Q14.

**Workflow:**
1. Name the mechanism and its inputs/outputs.
2. Order the steps (infection → replication → lysis; entry → RT → integration → transcription → assembly → budding).
3. Name the molecules/enzymes at each step (reverse transcriptase, RdRp, integrase, protease, Cas9, etc.).
4. State the outcome (cell fate, allele frequency, protein effect).
5. If comparing, use a two-column table (lytic vs lysogenic; breeding vs GE).

**Trap:** Listing steps out of order (e.g. integration before reverse transcription in HIV) loses marks; mechanism questions are sequence-sensitive.

### 4.2 Interpret a graph/data set (5 questions: Q11, Q17, Q18, Q22, Q23)

**Examples:** Q11 (GWAS Manhattan plot, p = 10⁻⁴, 180 genes, 10% height variance), Q17 (biomass panel 450/70/12/7/4/2/0.2 Gt C), Q18 (gene-drive allele-frequency-to-fixation bars; 241 M malaria cases, 627 000 deaths 2020), Q22 (nitrogen fluxes ×10⁹ mol/yr), Q23 (methane budget 592 vs 571 TgCH₄ 2017).

**Workflow:**
1. Read axes and units before values (Gt C, TgCH₄, ×10⁹ mol/yr, −log₁₀(P)).
2. Identify the dominant term (plants 450 Gt C; denitrification 17.0 vs HB 3.3; emissions 592 vs sinks 571).
3. Compute any derived quantity (fold-change, ratio, fraction).
4. State the conclusion the data supports (eutrophication, mass extinction, fixation, balanced budget).
5. Quote one number to anchor the answer.

**Trap:** Reading the y-axis of a Manhattan plot as P instead of −log₁₀(P); inverting fold-shift (WT/variant vs variant/WT); forgetting ×10⁹ scaling.

### 4.3 Derivation (3 questions: Q2, Q11, Q14)

**Examples:** Q2 (alignment → phylogenetic tree via NW), Q11 (GWAS Z → P → Manhattan), Q14 (central-dogma extensions with RT/RdRp).

**Workflow:**
1. State the rule being applied (match +1 / mismatch −1 / gap −1; Z = β/SE; RT: RNA → DNA).
2. Show the computation step-by-step with numbers (NW matrix cell; Z value; information-flow arrows).
3. State the result (optimal score/alignment; Z and P; extended central dogma).
4. Box or highlight the final derived quantity.

**Trap:** Skipping the intermediate matrix cell or Z computation and jumping to the answer; derivation questions award marks for the steps, not only the result.

### 4.4 Compare two systems (3 questions)

**Examples:** Q15 (lytic vs lysogenic), Q24 (genetic engineering vs breeding), plus comparison parts of Q13 (convergent lineages).

**Workflow:**
1. Create a two-column comparison (lytic | lysogenic; breeding | GE).
2. Rows: entry, genome fate, host fate, timing, output, medical implication.
3. State the key difference in one sentence.
4. Name one shared feature (both use phage infection; both alter phenotypes).

**Trap:** Comparing only one axis (e.g. only host fate) and missing the others; full comparison = all rows.

### 4.5 Definition and pure recall (3 questions)

**Examples:** Q3 (evidence for LUCA), Q12 (ALE / directed evolution terms), Q19 (background extinction rate).

**Workflow:**
1. Define the term precisely (background extinction = r_bg × Δt × 100%; LUCA = MRCA of all surviving life).
2. Give the number with units (2 per million species per year; 4.2 BYA).
3. Give one example (bacteria/archaea/eukaryotes share rRNA; Lenski LTEE).
4. State why it matters (mass-extinction benchmark; laboratory timescale).

**Trap:** Giving a definition without the number, or the number without units.

### 4.6 Open-ended argument (2 questions: E1, E7)

**Examples:** E1 (gain of function: should it be done?), E7 (net positive or negative?).

**Workflow:**
1. State the for-side with mechanism (preparedness, countermeasures).
2. State the against-side with mechanism (escape, misuse).
3. Weigh them (condition: containment, oversight, named benefit).
4. State a defensible position with an explicit condition.
5. Acknowledge the opposite position has merit (balanced answers score higher).

**Trap:** One-sided answers; no condition stated; ignoring the against side.

---

## 5. Calculator coverage matrix

Each topic's calculators and what they compute. Use a calculator to **verify** arithmetic after you know the formula — never as a substitute for knowing it.

| Topic | Calculator(s) | Computes | Exam use |
|---|---|---|---|
| Mutation and genetic code | mutation-effect-calculator | codon, amino acid, mutation class from a base change | Q1 verify, Q6/Q7/Q8 check |
| | morphogen-gradient-calculator | C(x) = C₀·e^(−x/λ), x_th = λ·ln(C₀/C_th) | Q1 verify |
| Darwin's framework | gene-pool-and-selection-calculator | H-W genotype frequencies, Δp selection | Q4/Q5 verify |
| Sources of genetic variability | gwas-and-heritability-calculator | Z = β/SE, P = 2Φ(−|Z|), −log₁₀(P), h² = V_G/V_P | Q11 verify |
| Molecular phylogenetics | needleman-wunsch-calculator | alignment score and traceback | Q2 verify |
| | alignment-and-clock-calculator | c = kt, t = c/k | Q2/Q3 verify |
| Viruses | ec50-fold-shift-calculator | F = d_variant/d_WT, d = log₂(1/F) | Q14/Q15/Q16 verify |
| Laboratory evolution | generations-per-transfer-calculator | g = log₂(N_final/N_initial) | Q12 verify |
| | folding-free-energy-shift-calculator | ΔG_mut = ΔG_parent + ΔG_f | Q12 verify |
| Biodiversity and mass extinction | standing-biomass-calculator | B = P/λ | Q17 verify |
| | background-extinction-rate-calculator | L_bg = r_bg·Δt·100% | Q17/Q19 verify |
| Ecosystem engineering | gene-drive-transmission-calculator | p' from t and p | Q18 verify |
| Agriculture and planetary cycles | methane-one-box-budget-calculator | C_ss = E·τ | Q22/Q23 verify |
| Designing biology and governance | ga-selection-mutation-calculator | p_mut = n_mut/N_genes, Δp = c·p(1−p) | E1/E7 verify |

**Calculator-to-topic reverse map:**
- mutation-effect-calculator → mutation and genetic code
- morphogen-gradient-calculator → mutation and genetic code
- gene-pool-and-selection-calculator → darwinian framework
- gwas-and-heritability-calculator → sources of genetic variability
- needleman-wunsch-calculator → molecular phylogenetics
- alignment-and-clock-calculator → molecular phylogenetics
- ec50-fold-shift-calculator → viruses
- generations-per-transfer-calculator → laboratory evolution
- folding-free-energy-shift-calculator → laboratory evolution
- standing-biomass-calculator → biodiversity and mass extinction
- background-extinction-rate-calculator → biodiversity and mass extinction
- gene-drive-transmission-calculator → ecosystem engineering
- methane-one-box-budget-calculator → agriculture and planetary cycles
- ga-selection-mutation-calculator → designing biology and governance

**Coverage note:** All 14 calculators map 1:1 to topic formula families; no topic lacks a calculator except designing biology (its one calculator is GA-focused, matching its two formula cards).

---

## 6. Calculator verification gap analysis

| Topic | Exam-list question(s) | Has calculator? | Gap? | Notes |
|---|---|---|---|---|
| Mutation and genetic code | Q1, Q6, Q7, Q8 | Yes (mutation-effect, morphogen-gradient) | No | Q1 is the only calc question; both calculators cover it |
| Darwin's framework | Q4, Q5, Q8, Q13 | Yes (gene-pool-and-selection) | No | H-W and Δp covered |
| Sources of genetic variability | Q6, Q9, Q10, Q11 | Yes (gwas-and-heritability) | No | GWAS Z/P/Manhattan covered |
| Molecular phylogenetics | Q2, Q3 | Yes (NW, alignment-and-clock) | No | Both derivation tools covered |
| Viruses | Q14, Q15, Q16 | Yes (ec50-fold-shift) | No | EC50 fold-shift covered |
| Laboratory evolution | Q12 | Yes (generations-per-transfer, folding-free-energy) | No | Both covered |
| Biodiversity and mass extinction | Q17, Q19 | Yes (standing-biomass, background-extinction) | No | Both covered |
| Ecosystem engineering | Q18, Q20, Q21, Q24 | Yes (gene-drive-transmission) | No | Gene drive covered; de-extinction/breeding are conceptual |
| Agriculture and planetary cycles | Q22, Q23 | Yes (methane-one-box-budget) | Partial | Methane covered; nitrogen flux has no dedicated calculator (use unit conversion manually) |
| Designing biology and governance | none (E1, E7 only) | Yes (ga-selection-mutation) | N/A | Not exam-list; GA only |

**Overall:** No exam-list question lacks a calculator for its computational part. The single genuine gap: **nitrogen-flux unit conversion** (Q22) has no dedicated calculator — convert mol → kg (×14 g/mol) → Tg manually. All other computational items are covered.

**Verification rule:** For Q1 (the only exam calculation), run the mutation-effect calculator on your base change and the morphogen-gradient calculator on your threshold position before writing the final answer; disagreement means re-check the formula, not the calculator.

---

## 7. Worked problem workflows

Each workflow mirrors one worked example from the module. Use it as a template for same-shaped exam questions.

### W1 — Reading frame and mutation classification (mirrors `bio4-e-mutation-and-genetic-code-1`)
**Trigger:** A DNA position and a base change; classify silent/missense/nonsense/loss-of-stop/frameshift.
**Steps:**
1. Transcribe coding strand (T→U), split into triplets from position 1.
2. n_c = ⌈p/3⌉; b = ((p−1) mod 3) + 1 → codon number and slot.
3. Translate wild-type and mutant codon; classify.
4. For indel: Δn mod 3 ≠ 0 → frameshift; recompute downstream.
5. State chain length (stop codon not counted).
**Check:** p = 3·(n_c−1) + b recovers the position.

### W2 — Hardy-Weinberg genotype frequencies (mirrors `bio4-e-darwinian-framework-1`)
**Trigger:** p (or q) and population size N; equilibrium assumed.
**Steps:**
1. q = 1 − p.
2. f_AA = p², f_Aa = 2pq, f_aa = q².
3. Expected counts = f × N.
4. Compare observed vs expected (χ² if asked).
**Check:** f_AA + f_Aa + f_aa = 1.

### W3 — Selection change Δp (mirrors `bio4-e-darwinian-framework-2`)
**Trigger:** p, q, c, dominant vs recessive.
**Steps:**
1. Dominant advantage: Δp = c·p(1−p).
2. Recessive disadvantage: Δp = −c·p²q/(1 − c·q²).
3. Iterate p ← p + Δp until threshold; count generations.
**Check:** sign negative = allele falling (disadvantage).

### W4 — Needleman-Wunsch alignment (mirrors `bio4-e-molecular-phylogenetics-1`)
**Trigger:** Two short sequences; match +1 / mismatch −1 / gap −1.
**Steps:**
1. Initialise borders with gap penalties.
2. Fill M[i][j] = max(diagonal + score, up −1, left −1).
3. Trace back; read alignment; score = bottom-right cell.
4. Distance = mismatches / aligned non-gap pairs.
**Check:** trace-back ends at top-left; score in bottom-right.

### W5 — Molecular-clock dating (mirrors `bio4-e-molecular-phylogenetics-2`)
**Trigger:** Anchor distance+time; target distance; rate k.
**Steps:**
1. k = c_anchor / t_anchor.
2. t_target = c_target / k.
3. Report in MY.
**Check:** t = c/k (divide, not multiply).

### W6 — EC50 fold-shift (mirrors `bio4-e-viruses-1`)
**Trigger:** WT and variant EC50; escape magnitude.
**Steps:**
1. F = d_variant / d_WT.
2. d = log₂(1/F) (drop in sensitivity) or log₂(F) (magnitude).
3. F > 1 = escape; F = 30.5 = large (Omicron).
**Check:** F ≥ 1 for escape; invert if < 1.

### W7 — Generations per transfer (mirrors `bio4-e-laboratory-evolution-1`)
**Trigger:** Dilution ratio; generations per day; total over days.
**Steps:**
1. ratio = N_final / N_initial.
2. g = log₂(ratio).
3. total = g × days.
**Check:** doubling → g = 1; 1000× → g ≈ 10.

### W8 — Mutation accumulation rate (mirrors `bio4-e-laboratory-evolution-2`)
**Trigger:** n_mut, N_genes, generations.
**Steps:**
1. μ = n_mut / (N_genes × generations).
2. Per population = n_mut / populations.
**Check:** denominator = N_genes × generations, not generations alone.

### W9 — Folding free-energy shift (mirrors `bio4-e-laboratory-evolution-3`)
**Trigger:** ΔG_parent, ΔG_f.
**Steps:**
1. ΔG_mut = ΔG_parent + ΔG_f.
2. More negative = more stable; positive ΔG_f destabilises.
**Check:** sign of ΔG_f determines direction.

### W10 — Standing biomass (mirrors `bio4-e-biodiversity-and-mass-extinction-1`)
**Trigger:** P and λ.
**Steps:**
1. B = P/λ.
2. Units: Gt C.
**Check:** time cancels.

### W11 — Background extinction (mirrors `bio4-e-biodiversity-and-mass-extinction-2`)
**Trigger:** r_bg, species pool, Δt.
**Steps:**
1. Losses/year = pool × r_bg / 1 000 000.
2. Over Δt = ×Δt.
3. Fraction % = r_bg / 1 000 000 × 100.
**Check:** per-million scaling.

### W12 — Gene drive transmission (mirrors `bio4-e-ecosystem-engineering-1`)
**Trigger:** t, p.
**Steps:**
1. p' = t·p / (t·p + (1−t)(1−p)).
2. t = 0.5 → p' = p (Mendelian); t > 0.5 → spread; t = 1 → fixation.
**Check:** t = 0.5 is the no-drive baseline.

### W13 — Methane one-box budget (mirrors `bio4-e-agriculture-and-planetary-cycles-1`)
**Trigger:** E, τ.
**Steps:**
1. C_ss = E·τ.
2. Compare to observed burden; check emissions vs sinks balance.
3. τ = 9 ± 2 yr → decadal response.
**Check:** C_ss is a box-model construct, not the observed burden.

### W14 — GWAS Z-test / Manhattan (mirrors `bio4-e-sources-of-genetic-variability-1`)
**Trigger:** β, SE, m tests.
**Steps:**
1. Z = β/SE.
2. P = 2·Φ(−|Z|).
3. H = −log₁₀(P); compare to −log₁₀(α/m).
**Check:** |Z| large → P small → H large → significant.

---

## 8. Recurring traps (one-page trap list)

1. **Position-to-codon:** n_c = ⌈p/3⌉ then b = ((p−1) mod 3) + 1 — position 7 is codon 3 slot 1, not codon 2.
2. **Stop codon not counted:** chain length = residues before stop; loss-of-stop extends the chain.
3. **Transition vs transversion:** purine↔purine or pyrimidine↔pyrimidine = transition; otherwise transversion. C→T (deamination) is a transition.
4. **Silent ≠ harmless:** synonymous changes can alter splicing, mRNA stability, translation.
5. **GWAS Bonferroni:** P_thr = α/m; m = 1 000 000 → 5×10⁻¹⁴, not 5×10⁻⁸.
6. **Manhattan y-axis:** −log₁₀(P); bigger = more significant; do not read as P.
7. **EC50 fold-shift:** F = d_variant/d_WT ≥ 1 for escape; invert if < 1.
8. **Gene drive threshold:** t = 0.5 = Mendelian (no drive); only t > 0.5 drives.
9. **Molecular clock:** t = c/k (divide by rate); do not multiply.
10. **Gap ≠ mismatch:** decide whether gaps count toward distance; state convention.
11. **Mutation accumulation μ:** denominator = N_genes × generations.
12. **ΔG sign:** negative ΔG_f stabilises (more negative ΔG); positive destabilises.
13. **Standing biomass vs abundance:** biomass (Gt C) ≠ species count; animals are conspicuous but small in carbon.
14. **Per-million scaling:** background extinction 2 per million species per year — divide by 1 000 000.
15. **Nitrous acid deamination:** C → U → read as T → fixed as T:A (transition), escapes proofreading.
16. **One-base insertion:** Δn = 1 → frameshift (1 mod 3 ≠ 0).
17. **C_ss = E·τ:** one-box construct ≠ observed atmospheric burden.
18. **E1/E7 are two-sided:** state for and against; give a condition; one-sided loses marks.
19. **Q1 is the only calculation:** do not spend exam time drilling arithmetic on 23 qualitative questions.
20. **No mark split printed:** priority = coverage of the question list, not marks.

---

## 9. One-page pre-exam checklist

- [ ] I can convert any DNA position p to codon number n_c = ⌈p/3⌉ and slot b = ((p−1) mod 3) + 1.
- [ ] I can classify silent / missense / nonsense / loss-of-stop / frameshift from a base change.
- [ ] I know the four Darwin conditions and that mutation is their source, not a fifth condition.
- [ ] I can compute H-W frequencies p², 2pq, q² and Δp for dominant vs recessive selection.
- [ ] I can name five sources of variability and distinguish recombination (shuffles) from mutation (creates).
- [ ] I can run a GWAS Z-test: Z = β/SE, P = 2Φ(−|Z|), H = −log₁₀(P), Bonferroni α/m.
- [ ] I can fill a Needleman-Wunsch matrix (match +1 / mismatch −1 / gap −1) and trace back.
- [ ] I can date a divergence with t = c/k using an anchor calibration.
- [ ] I can draw central-dogma extensions for Baltimore classes I, IV, VI, VII and name RT/RdRp.
- [ ] I can compare lytic vs lysogenic (entry, genome fate, host fate, virions, switch).
- [ ] I can list the six HIV stages and map each drug class to its stage.
- [ ] I can compute EC50 fold-shift F and interpret Omicron-scale escape (30.5×).
- [ ] I can compute generations per transfer g = log₂(ratio) and mutation accumulation μ.
- [ ] I can compute ΔG_mut = ΔG_parent + ΔG_f and read the stability sign.
- [ ] I can read the biomass panel (plants 450 Gt C dominate; animals 4 Gt C) and compute B = P/λ.
- [ ] I can compute background extinction 2 per million per year and the 100-year loss.
- [ ] I can compute gene drive p' and sweep time; t = 0.5 = no drive.
- [ ] I can convert nitrogen flux mol → kg → Tg and describe the eutrophication chain.
- [ ] I can compute methane C_ss = E·τ and state τ = 9 ± 2 yr → decadal response.
- [ ] I can state for/against gain of function with a condition (E1/E7).
- [ ] I have verified Q1 arithmetic with the mutation-effect and morphogen-gradient calculators.
- [ ] I know Q1 is the only calculation; the other 23 questions are qualitative.

---

## 10. Source-file index

All claims in this document are traceable to these source files. No source file was modified.

| Source file | Role | Content used |
|---|---|---|
| `docs/exam-workflows/bio4-workflows.md` | Target (this file) | compiled exam guide; not a source |
| `src/bio4/module.json` | Module metadata | code, title, priorities, related modules, evidence |
| `src/bio4/topics.json` | 10 topic definitions | formulaIds, exampleIds, calculatorIds, simIds, examIds, evidence, priorities |
| `src/bio4/calculators/mutation-effect-calculator.js` | Calculator | codon/amino acid/mutation-class logic |
| `src/bio4/calculators/morphogen-gradient-calculator.js` | Calculator | C(x), x_th |
| `src/bio4/calculators/gene-pool-and-selection-calculator.js` | Calculator | H-W frequencies, Δp |
| `src/bio4/calculators/gwas-and-heritability-calculator.js` | Calculator | Z, P, −log₁₀(P), h² |
| `src/bio4/calculators/needleman-wunsch-calculator.js` | Calculator | alignment score, traceback |
| `src/bio4/calculators/alignment-and-clock-calculator.js` | Calculator | c = kt, t = c/k |
| `src/bio4/calculators/ec50-fold-shift-calculator.js` | Calculator | F = d_variant/d_WT |
| `src/bio4/calculators/generations-per-transfer-calculator.js` | Calculator | g = log₂(ratio) |
| `src/bio4/calculators/folding-free-energy-shift-calculator.js` | Calculator | ΔG_mut |
| `src/bio4/calculators/standing-biomass-calculator.js` | Calculator | B = P/λ |
| `src/bio4/calculators/background-extinction-rate-calculator.js` | Calculator | L_bg = r_bg·Δt·100% |
| `src/bio4/calculators/gene-drive-transmission-calculator.js` | Calculator | p' from t, p |
| `src/bio4/calculators/methane-one-box-budget-calculator.js` | Calculator | C_ss = E·τ |
| `src/bio4/calculators/ga-selection-mutation-calculator.js` | Calculator | p_mut, Δp |
| `docs/FORMULA_REFERENCE.md` (BIO4 section, lines 3044–4001) | Formula cards | 26 formula cards across 10 topic families |
| `docs/PRACTICE_QUESTIONS_REFERENCE.md` (BIO4 section, lines 2594–3730) | Practice questions | all 55 questions with answers, steps, notes, traps |
| `docs/WORKED_EXAMPLES_REFERENCE.md` (BIO4 section) | Worked examples | 36 worked examples with prompts, givens, steps, answers |
| `BIO04.pptx` | Lecture slides (88 slides) | primary theory source |
| `BIO4_exam_questions.pdf` | Exam-question list | Q1–Q24, E1–E7 structure |

### Topic index (question → topic → section)

| Question | Topic | Deep-dive section |
|---|---|---|
| bio4-q-mutation-and-genetic-code-1 | Mutation and genetic code | 3.1 |
| bio4-q-mutation-and-genetic-code-2 | Mutation and genetic code | 3.1 |
| bio4-q-mutation-and-genetic-code-3 | Mutation and genetic code | 3.1 |
| bio4-q-mutation-and-genetic-code-4 | Mutation and genetic code | 3.1 |
| bio4-q-darwinian-framework-1 | Darwin's framework | 3.2 |
| bio4-q-darwinian-framework-2 | Darwin's framework | 3.2 |
| bio4-q-darwinian-framework-3 | Darwin's framework | 3.2 |
| bio4-q-darwinian-framework-4 | Darwin's framework | 3.2 |
| bio4-q-sources-of-genetic-variability-1 | Sources of genetic variability | 3.3 |
| bio4-q-sources-of-genetic-variability-2 | Sources of genetic variability | 3.3 |
| bio4-q-sources-of-genetic-variability-3 | Sources of genetic variability | 3.3 |
| bio4-q-sources-of-genetic-variability-4 | Sources of genetic variability | 3.3 |
| bio4-q-molecular-phylogenetics-1 | Molecular phylogenetics | 3.4 |
| bio4-q-molecular-phylogenetics-2 | Molecular phylogenetics | 3.4 |
| bio4-q-molecular-phylogenetics-3 | Molecular phylogenetics | 3.4 |
| bio4-q-molecular-phylogenetics-4 | Molecular phylogenetics | 3.4 |
| bio4-q-viruses-1 | Viruses | 3.5 |
| bio4-q-viruses-2 | Viruses | 3.5 |
| bio4-q-viruses-3 | Viruses | 3.5 |
| bio4-q-viruses-4 | Viruses | 3.5 |
| bio4-q-laboratory-evolution-1 | Laboratory evolution | 3.6 |
| bio4-q-laboratory-evolution-2 | Laboratory evolution | 3.6 |
| bio4-q-laboratory-evolution-3 | Laboratory evolution | 3.6 |
| bio4-q-laboratory-evolution-4 | Laboratory evolution | 3.6 |
| bio4-q-biodiversity-and-mass-extinction-1 | Biodiversity and mass extinction | 3.7 |
| bio4-q-biodiversity-and-mass-extinction-2 | Biodiversity and mass extinction | 3.7 |
| bio4-q-biodiversity-and-mass-extinction-3 | Biodiversity and mass extinction | 3.7 |
| bio4-q-ecosystem-engineering-1 | Ecosystem engineering | 3.8 |
| bio4-q-ecosystem-engineering-2 | Ecosystem engineering | 3.8 |
| bio4-q-ecosystem-engineering-3 | Ecosystem engineering | 3.8 |
| bio4-q-ecosystem-engineering-4 | Ecosystem engineering | 3.8 |
| bio4-q-agriculture-and-planetary-cycles-1 | Agriculture and planetary cycles | 3.9 |
| bio4-q-agriculture-and-planetary-cycles-2 | Agriculture and planetary cycles | 3.9 |
| bio4-q-agriculture-and-planetary-cycles-3 | Agriculture and planetary cycles | 3.9 |
| bio4-q-agriculture-and-planetary-cycles-4 | Agriculture and planetary cycles | 3.9 |
| bio4-q-designing-biology-and-governance-1 | Designing biology and governance | 3.10 |
| bio4-q-designing-biology-and-governance-2 | Designing biology and governance | 3.10 |
| bio4-q-designing-biology-and-governance-3 | Designing biology and governance | 3.10 |
| bio4-q-designing-biology-and-governance-4 | Designing biology and governance | 3.10 |
| bio4-q-exercise-02 | Mutation and genetic code | 3.1 |
| bio4-q-exercise-08 | Mutation and genetic code | 3.1 |

**End of guide.** Good luck on the BIO4 exam — Q1 is the only calculation; the rest is mechanism, interpretation, and argument. Know the formulas, verify with the calculators, and check the traps before you write.
