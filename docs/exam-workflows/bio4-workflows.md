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