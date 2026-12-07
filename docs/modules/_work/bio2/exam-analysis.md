# BIO2 — exam analysis

Read in full: `.work/txt/BIO2_exam_questions.txt`, `.work/txt/Exercises_BIO2_Autumn2026.txt`, `digest-1.md`, `digest-2.md`.
Counting set = 46 items: exam list 23 (A1–A6 applied + Q1–Q17 qualitative, printed order; the list prints no numbers, labels are mine) + exercise sheet 23 (B01–B18 = quiz BIO2-01–BIO2-18, plus 1a, 4aD, 4dD, 4f, 4g). Slide call-outs: "Q1"→A2, "Q2"→A3, "Q3"→A4/A1, "Q4"→A5, "Q6"→A6.

## Exam-question list

| id | kind | concepts | asks |
|---|---|---|---|
| A1 | calc | seq space | compare combinatorial diversity of DNA/RNA vs protein sequences of different lengths |
| A2 | calc | codon table | translate an RNA sequence into amino acids and vice versa, given the codon table |
| A3 | calc | frames, ORFs, genome size | determine/estimate how many (open) reading frames a given piece of dsDNA of given length has |
| A4 | deriv | alt code, seq space | mathematics of the genetic code; doublets instead of triplets, more/less nucleotides |
| A5 | calc | bits/bytes, genome size | compute the quantity of information stored in a piece of DNA |
| A6 | calc | genome/transcriptome/proteome/metabolome sizes, synth rate | rough size of genome, transcriptome, proteome, metabolome and rate of protein synthesis of a simple bacteria |
| Q1 | concept | genotype/phenotype | what are genotype and phenotype of an organism? |
| Q2 | concept | central dogma, replication, transcription, translation | principal direction of information flow in the central dogma and how the individual steps work |
| Q3 | concept | double helix | role/significance of the DNA double strand structure |
| Q4 | concept | chromatin, histones | by what mechanism is DNA compacted such that it fits into the nucleus? |
| Q5 | concept+calc | PCR | principle of the PCR reaction, what it is used for, simple calculation of exponential amplification |
| Q6 | concept | sequencing by synthesis, nanopore | overall ideas behind DNA sequencing by synthesis and nanopore sequencing |
| Q7 | concept | DNA vs RNA chemistry | chemical difference between DNA and RNA; recognise it from a molecular structure |
| Q8 | concept | DNA vs RNA roles | different roles and chemical properties of DNA and RNA in an organism |
| Q9 | concept | translation, ribosome | what happens in translation? what is the ribosome? |
| Q10 | concept | genetic code, 20 aa, degeneracy | how many amino acids make proteins; how are they encoded by nucleotides in RNA? |
| Q11 | concept | proofreading | what is kinetic proof reading and why does it exist? |
| Q12 | concept | regulation | why does gene expression need to be regulated? |
| Q13 | concept | transcription factors | what are transcription factors? |
| Q14 | concept | operon, lac operon | what is an operon; how does the lac operon work (schematically)? |
| Q15 | concept | epigenetics | what are epigenetic modifications? |
| Q16 | concept | DNA data storage | advantages and disadvantages of DNA as a data storage medium |
| Q17 | concept | CRISPR-Cas | what is CRISPR-Cas and what is it used for? |

## Exercise sheet

| id | asks | tests / computes (check) |
|---|---|---|
| B01 | 1b How many different DNA sequences encode M V R V A I N G F G *? | degeneracy → synonymous codons per residue, combine, ×3 for stop = 2.2e5 |
| B02 | 2a Probability of a 90-nt (30 aa) ORF in one random frame | ORF prob → (1/64)(1−3/64)^29(3/64) = 1.8e-4 |
| B03 | 2b Same for a typical 300-aa protein | ORF prob → (1/64)(1−3/64)^299(3/64) = 4.3e-10 |
| B04 | 2c Chance ORFs in a ~4 Mbp genome, short proteins | ORF prob × genome size → 1.5e3 (factor 2) |
| B05 | 2c Same for typical (300 aa) proteins | → 3.4e-3 (factor 2) |
| B06 | 2d Find the ORF(s) in the printed sequence; how long is the longest protein? | frames, codon table → scan ATG by 3s to TAA/TAG/TGA = 32 aa to TAG (also 7 aa) |
| B07 | 3a Codon length for a 2-base genetic code encoding 20 aa | alt code → 2^k ≥ 20 → k = 5 |
| B08 | 3b How many distinct amino acid sequences of length 4? | seq space → 20^4 = 1.6e5 |
| B09 | 3c Order 20², 4³, 20⁴, 4⁵ | seq space → 64 < 400 < 1024 < 1.6e5 |
| B10 | 4a E. coli genome 4.6 Mbp → how many bytes? | bits/bytes → 2 bits/nt → 1.15e6 B |
| B11 | 4a Data density in GB per m³ (DNA fills a 1 µm³ cell) | density, unit conv → 1.15e15 GB/m³ |
| B12 | 4b Human cell 6.3 Gbp → how many gigabytes? | bits/bytes → 1.6 GB |
| B13 | 4b Density if DNA fills a 50 µm cell vs packed in a 10 µm nucleus | density, volume, compaction → 2.4e13 → 3.0e15 GB/m³ (×125) |
| B14 | 4c Bytes to describe the transcriptome (~1800 mRNAs, 1000 nt) | transcriptome, copy no., bits → 4.5e5 B |
| B15 | 4d Bytes to describe the proteome (~2300 proteins, 300 aa) | proteome, copy no., bits → 4.3e5 B |
| B16 | 4d How many ribosomes does the cell need? | synth rate → 3e6×300 ÷ (15 aa/s × 1440 s) = 4.2e4 |
| B17 | 4e Concentrations of >10⁸ and ~100 molecules per cell | metabolome, concentration → 0.17 M, 1.7e-7 M |
| B18 | 4e Bytes to describe the metabolome (top 100 species + copy number) | metabolome, copy no., bits → ~1e3 B |
| 1a | Give one DNA sequence that encodes the peptide | codon table → construct 33-nt DNA |
| 4aD | Compare DNA data density with a modern SSD (DNA ≈ 0.5 % of cell mass) | density, DNA storage → compare GB/m³ |
| 4dD | Why so many more ribosomes (~4e4) than mRNAs (~1800)? | ribosome, transcriptome, proteome → polysomes |
| 4f | Is more information in E. coli DNA or in the rest of the cell? What else is missing? | bits/bytes, genome vs transcriptome/proteome/metabolome |
| 4g | How would the estimate change for a human/eukaryotic cell? | genome size, bits/bytes |

## Concept frequency (n = items touched; ids are the evidence)

- genome size 12: A3,A5,A6,B04,B05,B10,B11,B12,B13,4aD,4f,4g · information content bits/bytes 9: A5,B10,B11,B12,B14,B15,B18,4f,4g
- frames & ORFs 6: A3,B02,B03,B04,B05,B06 · codon table/genetic code 6: A2,A4,Q10,B01,B06,1a · sequence space 6: A1,A4,B01,B07,B08,B09
- degeneracy & alternative code 5: A4,B01,B02,B03,B07 · chance-ORF probability 5: A3,B02,B03,B04,B05 · proteome 5: A6,B15,B16,4dD,4f
- translation & ribosome 4: Q2,Q9,B16,4dD · transcriptome 4: A6,B14,4dD,4f · metabolome 4: A6,B17,B18,4f · copy numbers 4: B14,B15,B17,B18
- information density GB/m³ 3: B11,B13,4aD · volume/unit conversion µm³→L,m³ 3: B11,B13,B17 · protein synthesis rate 3: A6,B16,4dD
- chromatin & histones 2: Q4,B13 · gene regulation 2: Q12,Q14 · DNA data storage 2: Q16,4aD
- 1 each: central dogma Q2 · replication Q2 · transcription Q2 · genotype/phenotype Q1 · double helix Q3 · PCR Q5 · sequencing Q6 · DNA vs RNA chemistry Q7 · DNA vs RNA roles Q8 · proofreading Q11 · transcription factors Q13 · lac operon Q14 · epigenetics Q15 · CRISPR-Cas Q17

## Skills demanded

- calculate — 24 (A1–A6, B01–B18): every quiz item wants a number
- derive — 17 (A3,A4,A5,B02,B03,B04,B05,B07,B10–B18): probability product, bits budget, volume/density, rate×time
- estimate order of magnitude — 10 (A6, B10–B18); the sheet wants 1–2 significant figures
- explain a mechanism — 15 (Q2–Q9, Q11–Q15, Q17, 4dD)
- compare two systems — 6 (A1, Q8, Q16, B09, 4aD, 4f)
- recall/define — 2 (Q1, Q10)
- interpret a graph — 0: neither document gives or asks about a graph (graphs are slide figures only)

## Gaps and cautions

- PCR maths is asked (Q5) but no exercise or quiz item covers it — the website must supply one.
- Slides-only, no exercise backing: PCR maths, sequencing, lac operon, transcription factors, epigenetics, CRISPR, DNA-storage pros/cons, proofreading, DNA/RNA chemistry.
- No multiple-choice anywhere; the Vevox polls print identical values on all options (80.88 %, 89.89 %, 86.00 %) — artefact, not data.
- B06 depends on exact bases: sheet text = 112 nt (40+40+32), ORFs 32 aa + 7 aa; digest-2 = 108 nt (37+40+31), 31 aa + 7 aa. Reproduce the printed sheet and hand-check.
- B06 ambiguity: the hint scans forward ATGs only, but a reverse-complement ORF (13 aa) exists; the last forward ATG has no stop, so it is not an ORF.
- 2c factor ambiguity: the sheet says factor 2 (two strands) and never says whether to add factor 3 for reading frames — answers differ ×3 (1.5e3 vs 4.4e3).
- Genome size inconsistent in the sheet: 2c "about 4 million bp" vs 4a E. coli 4.6 Mbp. Metabolome range conflict: sheet says >10⁸ molecules/cell, digest-2 says >10⁶ — use the sheet.
- The appendix RNA codon table and the amino-acid code table are images absent from the .txt, yet B01 and B06 need them.
- No printed answers on the sheet (18 quiz items live in DTU Learn; the 5 discussion parts have no model answer) — publish worked answers.
- 2b does not restate 2a's counting rule (stop not counted; 30 aa = start + 29) — state it.
- Digest slide call-outs skip "Question 5" (1,2,3,4,6 appear) — do not promise one. The p-30 caption prints "4³ = 16 amino acids" against the slide body "4³ = 64" — do not repeat the caption.
- digest-2: no ex2 p-6 exists; 2d's body is the last available content.
