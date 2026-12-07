# BIO2 — survey digest, part 1

Covers bio2 pages p-01 to p-54 (notes s-01 to s-09). The overview slide (s-01) also promises recombinant DNA technology and biotechnology/synthetic biology, which are not in these nine batches — likely a later digest. No exercise-sheet pages exist in these notes; all nine batches are lecture slides, so the "Exercise questions seen" list holds every question and exam call-out visible (ten items).

## Candidate topics

### Module framing, learning objectives, and genotype vs phenotype
- Sources: s-01.md
- Covers: Opens with the title slide (course 27020, track/group deadlines), a Vevox participation slide, and a four-point recap from BIO1 — living systems are steady states far from equilibrium; a small set of physical concepts explains them; evolution lets life occur wherever a few physical constraints hold; Earth conditions and life shape each other. The overview slide lists the lecture plan (central dogma, replication, transcription, translation and the genetic code, gene regulation, recombinant DNA technology, biotechnology/synthetic biology) and five learning objectives, including working with the genetic code and understanding PCR, sequencing, CRISPR/Cas and basic synthetic biology. A closing slide defines genotype as digital gene information and phenotype as the analog, continuous characteristics (shape, weight, height, smooth vs wrinkled peas).
- Quantitative content: course number 27020; deadlines 14.9. and 16.9.; Vevox session ID 167-885-738. No biological numbers.
- Figures: vertical colour-coded central-dogma schematic (blue DNA helix → green mRNA strand → green folded globule on a pink spiral, with Y-shaped antibody-like icons); black-and-white QR code; colour photograph of two heaps of green peas (~30 round smooth above, ~30 wrinkled below).

### The central dogma and the structure of DNA
- Sources: s-02.md, s-07.md
- Covers: Crick's central dogma is drawn as a flow chart — sequence information flows DNA → RNA → protein and never back from protein, with replication as a DNA-only self-loop (retroviruses the stated exception). DNA itself is introduced as a double helix with base pairs, hydrogen bonds and planar bases, solved in 1953, with portraits of the credited scientists and their Nobel prizes. The Part I summary slide names the three mechanisms and their enzymes — replication (DNA polymerase), transcription (RNA polymerase; mRNA, tRNA, rRNA, snRNA) and translation (ribosomes, with the code set by tRNAs and aminoacyl-tRNA synthetases) — and closes on the line that proof reading improves the fidelity of every step.
- Quantitative content: 1953 (helix solved); 1962 and 1975 (Nobel years for Crick and Baltimore); Nature volume 171, pages 737–738; 4 RNA classes. No equations.
- Figures: central-dogma flow chart (DNA/RNA/Protein boxes with "Transcription", "Translation" arrows and a circular "Replication" loop over DNA); ball-and-stick double helix with "Sugar-phosphate backbone" callout and a base-pair chemistry inset labelled Base pairs / Hydrogen bonds / Planar; four scientist portraits.

### Excursion: DNA origami and nanoscale self-assembly
- Sources: s-02.md
- Covers: Base-pairing rules let DNA sequences be designed so that they self-assemble into designed nanoscale structures. The slide walks through sequence design, hydrogen-bonded base pairing and base stacking, a set of standard building-block motifs (CA, CP and CB), a four-stage assembly sequence, and a published tile-based origami example. It closes with a mock-up of a biocadnano.org page for a DNA origami powered by nanosensors that produces a signal when a specific biomarker is present.
- Quantitative content: 2013 (year in the linked RSC article PDF path); 2021 (citation "Dey et al. Nat. Rev. Neth. Prim. 2021"). No equations.
- Figures: four-panel schematic A–D (loop with "base pair"/"Base stacking"/"hydrogen bonds"; six labelled building-block motifs; four-stage assembly; DNA tile lattice and ring assembly); web-page mock-up with two purple origami renderings and a small unlabelled bar chart.

### DNA as a polyelectrolyte: compaction and chromatin
- Sources: s-02.md, s-07.md
- Covers: DNA is a charged polymer that would form an expanded coil but is compressed in the nucleus; the slide asks how 2 m of human DNA fits in a nucleus of 5 µm. Chromatin resolves this: negatively charged DNA is complexed with positively charged histone protein, giving compact packaging with lightly packed euchromatin and densely packed heterochromatin, drawn as nucleosomes on a string. A live poll then tests the mechanism, offering electrostatic attraction (correct) against sign-swapped, high-solute-screening and hydrophobic-effect distractors.
- Quantitative content: 48,000 bp (lambda DNA imaged by AFM); 250 nm (AFM scale bar); 2 m of DNA per human cell; 5 µm nucleus diameter; 7 nucleosome beads (counted from the drawing); poll readouts 0% before voting and 68.68% identical on all four options.
- Figures: two AFM micrographs of lambda DNA (sparse coil A, dense mat B) with scale bar; cut-away nucleus with pores, chromatin network and nucleolus; electron micrograph of a nucleus labelled Heterochromatin / Euchromatin; nucleosome "beads on a string" cartoon labelled DNA, Nucleosome, Histone tail.

### DNA replication: mechanism, speed, accuracy
- Sources: s-02.md, s-03.md
- Covers: Replication needs a template, the four dNTPs, DNA polymerase and a primer, and runs in three phases (initiation, elongation, termination). Because synthesis is always 5′ → 3′, each fork yields one leading and one lagging strand. A second slide stresses the speed and accuracy of the process, re-scaling it into a delivery-truck logistics analogy (the machinery is truck-sized, delivers a parcel every 17 cm, takes 4.40 min to replicate the E. coli genome and covers 400 km), ending on the error rate of one mistake per 170 km.
- Quantitative content: 4 dNTPs (dATP, dGTP, dCTP, dTTP); 3 phases; 5′ → 3′; ≈1000 nt/s in E. coli; ≈400 nm/s (375 mph) fork speed; 1 parcel per 17 cm; 4.40 min; 400 km (250 miles); 1 error per 170 km (106 miles); source line "edited from Baker and Bell, Cell 1998".
- Figures: mini central-dogma diagram with a hand-drawn red ellipse around DNA and the replication loop; Y-shaped replication bubble with parental strands in one colour pair and new fragments on the lagging arms; colour photograph of a white FedEx truck on a tarmac.

### The energy of information: Landauer's limit and DNA erasure
- Sources: s-03.md
- Covers: Digital information is stored either as electric charge or as magnetization, and both modes are much less energy-efficient per bit than storing it in DNA. The excursion then argues that erasing information is always tied to a material system and always releases heat, so per-bit erasure has a thermodynamic floor set by Landauer's principle. DNA cleavage is shown to sit far above that floor: erasing 2 bits of information from DNA costs the entropy of cleaving one nucleotide monophosphate, roughly an order of magnitude above the Landauer limit.
- Quantitative content: k_B T ln 2 heat per bit erased; k_B ≈ RT ≈ 4×10⁻²¹ J; ~7×10⁻²⁰ J to cleave one nucleotide monophosphate from DNA; 2 bits erased in the DNA example.
- Figures: floating-gate (flash-memory) transistor cross-section (control gate, insulator, floating gate, tunnelling oxide, source/drain) captioned as an SSD building block; extreme close-up photograph of a hard-disk read/write head tip; two-column bit-erasure schematic, column (a) with four stages and column (b) with three, captioned "Bit erasure is isothermal compression".

### PCR: amplifying DNA
- Sources: s-03.md
- Covers: PCR amplifies a chosen DNA sequence exponentially by repeated cycles of denaturing, primer annealing and polymerase extension, made practical by a thermostable polymerase from an extremophile. The slide presents the cycle as a five-stage scheme (starting template, denaturing, annealing, extension, amplification) and credits Kary B. Mullis with the 1993 Nobel Prize in Chemistry.
- Quantitative content: 1993 (Nobel Prize in Chemistry, Kary B. Mullis); copy numbers 2, 4, then many copies across cycles (only 2 and 4 legible).
- Figures: PCR cycle diagram spanning two thirds of the slide width (double-stranded template with coloured base blocks → separated rails with heat arrows → red/blue primers hybridised → extended strands → dense bundle of products with copy-number digits); black-and-white portrait of Kary B. Mullis beside a *Science* cover with a DNA-fingerprint-style band.

### DNA sequencing: three generations and the cost collapse
- Sources: s-03.md, s-04.md
- Covers: Sequencing is presented in three generations — chain termination, sequencing by synthesis, and nanopore sequencing — with the cost trajectory as the story: the Human Genome Project (1990–2003), mostly first-generation, cost 2.7 billion dollars, while a read cost 200 dollars by 2006. Second-generation sequencing by synthesis is then shown in detail: many short, colour-coded reads are produced in parallel from clustered templates, with each fluorescent colour standing for one of A, C, G, T.
- Quantitative content: Human Genome Project 1990–2003 at 2.7 billion $; 200 $ per read in 2006; 3 generations; 4 bases per colour-coded read. No equations.
- Figures: large Alberts et al. "Figure 3.1 Physical biology of the cell, in a nutshell" infographic; Human Genome Project circular emblem (1990–2003); a dark banner strip naming "Sir Dave Killerman and Sir Shankar Balasubramanian"; an illumina-branded graphic of colour-coded vertical bars over a bead cluster with a base-letter column (A, C, G, T).

### Third-generation nanopore sequencing and long reads
- Sources: s-04.md
- Covers: A long DNA strand is translocated through a small pore under an applied electric field and the base identity is decoded from the change in ionic current as each base passes. The point of the third generation is that a single continuous, unfragmented molecule is read directly through one protein pore — no fragmenting and no amplification of the template. The slide also notes the largest known genome was found by a sequencing consortium, with the reason unknown.
- Quantitative content: none — the only literal data is a 28-character and a 7-character nucleotide string in the readout box and stage labels "I" and "II". (The "largest known genome" press clipping is dated 2010, on p-24 in s-04.md.)
- Figures: two-stage nanopore loading schematic (crumpled DNA → pore with applied field; threaded strand) and a device/readout schematic with a green pore protein, orange-red strand segments and a black screen showing the nucleotide string with a cursor bar; computer-rendered nanopore sensor on a membrane.

### Who should hold your genetic data? Privacy and public cohorts
- Sources: s-04.md
- Covers: Personal genetic information is valuable to commercial companies, so care is needed in choosing whom to hand it to — 23andMe offered ancestry studies and personalised health information but also gave away the genetic information of close relatives, suffered a data breach in 2023 and filed for bankruptcy in 2026, and the company was sold to an NFP organisation led by co-founder Wojcik. Public alternatives are safer and feed healthcare research, notably the whole-genome sequencing of UK Biobank participants and the deCODE/Icelandic cohort published 14 August 2025. A live poll then asks the room whether they would let their genome be sequenced.
- Quantitative content: 490,640 UK Biobank participants; 500K (UK Biobank – 500K Genome – 1400G); 2023 (23andMe data breach); 2026 (bankruptcy, sale to an NFP organisation); 2025 and 14 August 2025 (Illumina Atlas Archive link; deCODE/Gudbjartsson publication); poll participant count 4139; poll shares 7.14% / 9.52% / 30.95% / 35.71% / 16.67% across the five options.
- Figures: stack of four app-card mock-ups (Personal Genome Project, 23andMe, Color Genomics, MRC IEU "Heart Health Reports"); Vevox question slide with all five options at 0% and the matching results slide with proportional dark-red bars.

### Genome size and the information content of a genome
- Sources: s-04.md
- Covers: Genome size spans five orders of magnitude (10⁰–10⁵ Mb) and does not scale with organismal complexity, because only a fraction of a eukaryotic genome encodes proteins directly while the rest is regulatory or of unknown function (largely repetitive sequence). The human bar is segmented into 22 chromosomes, and the speaker note concedes that the naive "bigger genome = more information = more complex organism" argument fails for eukaryotes. A red box flags this slide as exam Question 6, which quantifies the information content of DNA, RNA and proteome.
- Quantitative content: x-axis ticks 10⁰–10⁵ Mb (megabase = one million base pairs); 3 billion base pairs (human genome); 22 chromosomes, "Haploid"; less than one percent of total DNA on Earth (low-confidence caption clause); 2010 (Nature article on the largest known genome); exam "Question 6".
- Figures: horizontal log-scale bar chart of genome sizes with organism labels (Neurospora crassa, Saccharomyces cerevisiae, HOMO SAPIENS, and others), the human row split into 22 numbered chromosomes; Nature press-clipping panel with glowing green C. elegans worms; boxed call-out pairing an E. coli micrograph with "Question 6".

### Transcription: mechanism and the chemistry of RNA
- Sources: s-05.md
- Covers: Transcription copies one DNA strand into RNA using NTPs and RNA polymerase, in three phases (initiation, elongation, termination), with information flowing one way DNA → RNA → protein. The slide labels promoter, coding strand, template strand and termination, and shows RNA polymerase unwinding the duplex and releasing the transcript 5′ → 3′. The chemistry slide contrasts DNA and RNA three ways — double vs single strand, thymine vs uracil, and the presence vs absence of the 2′-OH on the sugar — and reads a ribonucleotide off as base + ribose (2′-OH, 3′-OH) + phosphate along a 5′→3′ direction.
- Quantitative content: 4 ribonucleoside triphosphates (ATP, GTP, CTP, UTP); 3 phases; 5′ and 3′ end labels; G≡C with 3 hydrogen bonds and A = T with 2 hydrogen bonds; sugar carbons 1′ (base attachment), 2′ (OH), 3′ (OH), 5′ (phosphate); RNA built from 4 nucleotides (A, U, G, C). No equations.
- Figures: central-dogma mini-scheme with DNA and RNA circled; black-and-white laboratory photograph (caption illegible); colour transcription-bubble diagram labelled DNA (double stranded), RNA polymerase, Promoter, Termination, Coding strand, Template strand, RNA (transcript), Direction of transcription, DNA + NTPs; "DNA vs RNA" infographic with thymine/uracil ring structures and a "Key point: one strand" call-out; ribonucleotide structural formula with 2′-OH and 3′-OH.

### Why both DNA and RNA: stability, half-life, fidelity
- Sources: s-05.md
- Covers: DNA is the long-term, error-corrected store — half-life "hundredths to thousands of years" and an error rate of 1:10⁹ — while RNA is the transient messenger, with a half-life of hours and an error rate of 1:10⁴. Because RNA is short-lived and ubiquitous, it must be protected from RNAse enzymes. The point is made with a viral replication cycle in which the polymerase is translated from the virus's own primary transcript.
- Quantitative content: DNA half-life "hundredths to thousands of years" (as printed); RNA half-life hours; DNA replication error rate 1:10⁹; RNA replication error rate 1:10⁴; 5 numbered steps in the viral replication cycle.
- Figures: viral replication-cycle diagram with numbered list (1 Viral genome enters, 2 Primary transcription, 3 Translation of the polymerase, 4 Genome replication, 5 Assembly) and mRNA exiting; colour photograph of a monkey captioned "DNA is very stable"; amber specimen with an "Insect inside" badge, captioned "But not THAT stable".

### Translation: the ribosome, the 20 amino acids, and mRNA vaccines
- Sources: s-05.md, s-06.md
- Covers: The ribosome reads RNA and builds a chain of amino acids, which then folds into a functional 3D protein. The 20 amino acids are grouped into four chemical-property classes (hydrophobic, hydrophilic, charged, aromatic/polar), and post-translational modifications widen that diversity further. As a biomedical excursion, mRNA vaccines deliver mRNA into muscle cells where ribosomes make the antigen protein, which is presented by skin cells and dendritic cells to the immune system, while leftover mRNA is degraded by RNases.
- Quantitative content: 20 amino acids; 4 chemical properties in bold; 3 colour-banded property groups in the reference chart (~8 / ~4 / ~8 entry boxes); vaccine panel has 4 call-outs (a–d) and 5 numbered intracellular steps (1–5); citation "Gote 2023, Int. J. Mol. Sci. 2023".
- Figures: central-dogma mini-scheme with RNA circled; polypeptide chain of coloured spheres with a two-subunit ribosome/tRNA inset; red arrow to a folded globular protein with a highlighted cleft; colour-banded amino-acid reference chart (individual names and one-letter codes illegible); syringe-into-arm vaccination chain; cell schematic with nucleus, mRNA, ribosomes, ER, antigen, dendritic cell and T cell.

### The genetic code: 4^3 = 64 and the codon table
- Sources: s-05.md, s-06.md
- Covers: The genetic code is a triplet code in which 4 RNA nucleotides give 64 codons, mapped either one-to-one or many-to-one onto the 20 amino acids. The full NCBI-style table arranges the 64 codons as 16 blocks of 16 (4 first bases × 4 second bases), colour-coded by amino-acid class, with the three stop codons UAA, UAG, UGA marked in red and AUG marked as Met. The code is degenerate but unambiguous and nearly universal. Slide call-outs flag this as exam Question 1 (working with the genetic code and translating nucleic acid sequences into protein sequences) and Question 3 (exploring the mathematics of alternative genetic codes).
- Quantitative content: 4³ = 64 (printed on the slide body); source caption prints "4³ = 16 amino acids" (contradicts the body — both readings recorded as printed); RNA alphabet A C G U; protein alphabet 20 letters (J, O, U, X, Z omitted); 3 nucleotides per triplet; 64 codons; 3 stop codons; AUG = Met.
- Figures: full 4×4 codon-table grid with "First base", "Second base", "Third base" headers, red Stop boxes, green Met box and a colour legend beneath (smallest codon letters and legend swatches at the edge of legibility); letterspaced alphabet rows (4 blue letters over 20 black letters); red "Question 3" call-out box.

### Decoding specificity and kinetic proof reading
- Sources: s-06.md
- Covers: Translational specificity cannot be explained by equilibrium hydrogen bonding alone — a 0.1 eV energy difference is expected from base pairing, whereas reality gives about 0.0001 eV, so the geometric check of the anticodon–codon pair must supply the missing discrimination. Extra specificity is then bought by kinetic proof reading: a high-energy intermediate is inserted so the wrong building block can detach at two points (reactions 1 and 3). The price of that fidelity is free energy, expressed as an exergonic coupling term.
- Quantitative content: ΔG = ε_correct − ε_incorrect; ΔG = 0.1 eV expected vs ΔG ≈ 0.0001 eV observed; anticodon "AAG" (correct) vs "AAC" (mismatch, red X); k_pep/k_cat ≫ k_off/k_cat, annotated 10² × 10⁻⁶ and a 10³ × term whose continuation is not legible; ε < 0; k_cat, k_pep, k_c and k_1, k_2, k_3 rate labels; "+ H₂O"; citation "Holds, PABA 1974".
- Figures: ribosome on mRNA with a tRNA entering from the upper right; cut-away zoom of the decoding site; two tRNA/anticodon cartoons side by side, the mismatch marked with a red X; generic reaction scheme (C + C → carbonyl → S → R → B → product) with k_cat above and k_pep / k_c below; named-species scheme (GDP-Pi + Pi feeding Ts + GTP + tRNA + A-site ⇌ mRNA + A-site + tRNA + A-site, "deacylation").

### Reading frames and open reading frames
- Sources: s-06.md
- Covers: One fixed mRNA sequence can be grouped into triplets in three different reading frames, each giving different codons and different in-frame start and stop codons — frame 1 opens with AUG marked "start", frames 2 and 3 are shifted by one and two bases. Each strand of DNA has 3 reading frames, so double-stranded DNA has 6, and a frame running from a start codon to the first stop codon is an open reading frame. The slide call-out flags this as exam Question 2: explore the mathematics and probabilities of finding open reading frames by chance in DNA sequences.
- Quantitative content: 3 reading frames per strand, 6 in total for dsDNA; one mRNA sequence shown 5′→3′ (legible head: AUG CGC AAC AAA UCC AAA UGG AAG GGG CCG AGC GCA GCC AAA UGC AAA UGC AAG AAC AAA UGC AAU GAA GGU UUC ACC AGC ACC UAC ACC CAG UAC AGC AAG UGC UGC AAG UGC CGA AAG GGU AUC ACC UGC AGC UGC UGC UGC); 3 stop annotations; full forward-frame sequences for a second example are printed in the note.
- Figures: single green monospaced mRNA sequence line with 5′/3′ ends; the same sequence regrouped into three aligned rows of spaced letters, frame numbers 1/2/3 bracketed at the left, annotated codons in red; six-frame layout (three colour-coded forward rows with right chevrons, two reverse-strand continuous lines with left chevrons, an underline marking the ORF, the lower line's leading ATG in red).

### Why regulate? Positive and negative control
- Sources: s-07.md
- Covers: Cells must produce substances in the right quantities to survive, to compete, and to perform their task in a multicellular organism (e.g. the pancreas), so transcription and translation are regulated by repressors, activators, co-activators and inducers that bind proteins or DNA/RNA to keep the cell in balance. Genes are controlled positively or negatively: an activator recruits RNA polymerase to the promoter to allow transcription, while a repressor occupies the promoter/operator to block it, and transcription from DNA to mRNA is possible only if RNA polymerase can bind the promoter. The "orchestra under a conductor" analogy is carried by the photograph rather than the text.
- Quantitative content: none biological — poll readouts 0% (question) and 68.68% on all four options (results); Vevox ID 167-685-738; Figure 11.3; © 2018, Second Edition.
- Figures: dense node-and-edge regulatory network map (node labels illegible); concert-hall orchestra photograph with conductor; two-panel Figure 11.3 schematic — "Positive regulation" and "Negative regulation", each with an upper (protein present) and lower (protein absent) DNA schematic showing Promoter, Operator, Activator / Activator binding site / Repressor, RNA polymerase, Transcription arrow, red X for "No transcription", and the captions "(No activation)" and "(No repressor)".

### The lac operon: two independent regulatory elements
- Sources: s-08.md, s-09.md
- Covers: Bacteria must respond fast to changing nutrient conditions, and grouping genes into operons lets them coordinate the production of equal amounts of gene products; the lac operon has two independent regulatory elements. With no lactose an active repressor dimer binds the operator and blocks RNA polymerase (output Off). With lactose present, the inducer allolactose inactivates the repressor so polymerase binds the promoter and the three genes z, y, a are transcribed and translated into β-galactosidase and transacetylase. At low glucose, cAMP acts as a second messenger, binds CRP, and the cAMP–CRP complex activates polymerase at the CAP site (output High); with glucose present, cAMP is low, CRP is inactive and polymerase binds only weakly (output Low). A quiz table asks the viewer to complete the four lactose/glucose combinations, answered on the next slide: high expression only when lactose is present and glucose absent.
- Quantitative content: state notation G (glucose) and L (lactose) with values $G = ?,\;L = 0$ / $G = 0,\;L = 0$ / $G > 0,\;L > 0$ / $L = 0$ as printed (the printed L values on the lactose-present slides contradict their titles); outputs Off, Low-High, High, Low; 2 regulatory elements; 3 structural genes (z, y, a); 4 states in the quiz table.
- Figures: linear map of the lac operon region (Promoter, Operator, lacI, CAP site, RNA polymerase, Lac repressor, β-galactosidase, lac permease, Transacetylase Gene, mRNA); four state schematics (repressor bound and transcription blocked; inducer-driven repressor inactivation with the three-tier repressor→transcription→translation cascade; CRP–cAMP activator bound at the CAP site; free "CRP (inactive)" and free polymerase); the 4-row quiz table with four red "?" cells, and the answered truth table (Yes/No/No, No/Yes/No, Yes/No/Yes, No/No/No); a logic schematic with Lactose, Glucose and cAMP boxes.

### Eukaryotic gene regulation: six stages, initiation, regulons
- Sources: s-09.md
- Covers: Eukaryotic gene expression can be regulated at six stages spanning transcription through post-translational processing, split across nucleus and cytoplasm. Initiation is then made concrete: RNA polymerase II is recruited to a promoter only after a specific transcription factor bound at the regulatory protein binding site attracts the general transcription factors — the slide asks how polymerase "knows" a transcription factor is bound at the enhancer. Finally, because a transcription factor is itself the product of its own gene, one TF can act at several target promoters, co-regulating them as a regulon. Splicing of introns and exons is mentioned in the caption but explicitly not covered in the lecture.
- Quantitative content: 6 numbered regulatory stages (1 under transcription, 2 after transcription, 3–5 during translation, 6 after translation); 3 target genes and 3 promoter blocks in the regulon (Gene A, Gene B, Gene C); 5′/3′ strand-end polarity labels; Roman numeral II in RNA polymerase II. No equations.
- Figures: tall six-panel eukaryote regulation strip, upper ~55% nucleus (chromatin fibre, transcription, RNA processing/splicing, nuclear export) and lower ~45% cytoplasm (translation, folding) with panels (1)–(6); promoter schematic with specific TF (hand-circled in red), general transcription factors, RNA polymerase II, promoter and binding sites; DNA bar with upstream TF gene and target promoter; the TF gene → mRNA → ribosome → TF protein chain; regulon layout with three green arrows onto Gene A / Gene B / Gene C promoters.

## Formulas seen
- DNA → RNA → Protein — s-01.md, s-02.md, s-07.md — the central-dogma direction of information flow
- k_B T ln 2 — s-03.md — Landauer heat generated per bit erased
- k_B ≈ RT ≈ 4×10⁻²¹ J — s-03.md — thermal energy scale at room temperature used to size the Landauer limit
- ~7×10⁻²⁰ J — s-03.md — entropy of cleaving one nucleotide monophosphate, the DNA erasure example (2 bits)
- 4³ = 64 — s-05.md — number of triplet codons from the 4-letter RNA alphabet
- 4³ = 16 amino acids — s-05.md — printed in the p-30 source caption only; contradicts the slide body (treat as a transcript artefact, not a fact)
- ΔG = ε_correct − ε_incorrect — s-06.md — free-energy discrimination between correct and incorrect base pairing
- Ts + GTP + tRNA + A-site ⇌ mRNA + A-site + tRNA + A-site — s-06.md — kinetic proof reading reaction scheme (Holds, PABA 1974)
- k_pep/k_cat ≫ k_off/k_cat — s-06.md — rate inequality expressing that proof reading buys specificity
- ε < 0 — s-06.md — exergonic coupling that funds the high-energy intermediate
- k_cat, k_pep, k_c, k_1, k_2, k_3 — s-06.md — rate/equilibrium labels on the two proof-reading schemes
- 5′ → 3′ — s-02.md, s-05.md, s-09.md — direction of synthesis (replication, transcription) and strand polarity
- G = ?, L = 0; G = 0, L = 0; G > 0, L > 0 — s-08.md — lac operon state notation (glucose, lactose) with output Off / Low-High / High / Low

## Numbers worth quoting
- 27020 — DTU course number — s-01.md
- 1953 (Nature 171, 737–738) — year the DNA double helix was solved; 1962 / 1975 — Nobel Prizes for Crick / Baltimore — s-02.md
- 48,000 bp / 250 nm (lambda DNA imaged by AFM, and its scale bar) and 2 m vs 5 µm (DNA per human cell vs nucleus diameter) — s-02.md
- 4 dNTPs, 3 phases — replication's substrates and stages — s-02.md
- ≈1000 nt/s — DNA synthesis rate in E. coli — s-03.md
- ≈400 nm/s (375 mph) — replication fork speed — s-03.md
- 4.40 min and 400 km (250 miles) — time and distance to replicate the E. coli genome — s-03.md
- 1 error per 170 km (106 miles) — replication error rate — s-03.md
- 4×10⁻²¹ J and 7×10⁻²⁰ J — Landauer thermal scale vs DNA cleavage entropy — s-03.md
- 1993 — Nobel Prize in Chemistry to Kary B. Mullis for PCR — s-03.md
- 1990–2003 and 2.7 billion $ — Human Genome Project years and cost — s-03.md
- 200 $ — sequencing cost in 2006 — s-03.md
- 490,640 — UK Biobank participants whole-genome sequenced — s-04.md
- 2023 / 2026 — 23andMe data breach and bankruptcy — s-04.md
- 4139 (poll participants) and 35.71% / 30.95% / 16.67% / 9.52% / 7.14% (the five genome-sequencing vote shares) — s-04.md
- 10⁰–10⁵ Mb, 3 billion base pairs, 22 chromosomes — genome-size range, human genome size, chromosome count — s-04.md
- 3 vs 2 hydrogen bonds — G≡C vs A=T base pairs — s-05.md
- 1:10⁹ vs 1:10⁴ and "hundredths to thousands of years" vs hours — DNA vs RNA error rate and half-life — s-05.md
- 20 amino acids in 4 property classes — s-05.md
- 64 codons, 3 stop codons (UAA, UAG, UGA), AUG = Met — s-05.md, s-06.md
- 0.1 eV vs 0.0001 eV — expected vs observed decoding free energy — s-06.md
- 3 frames per strand, 6 for dsDNA — s-06.md
- 6 eukaryotic regulation stages; 3 co-regulated target genes — s-09.md
- 68.68% — identical readout on all four DNA-compaction poll options — s-07.md

## Cross-cutting threads
- The central-dogma arrow chain is re-used and annotated across the deck (p-01, p-04, p-07, p-12, p-25, p-28, p-37), with the step currently under discussion circled by hand in red — a recurring visual spine for the module.
- DNA as a physical material rather than an abstraction: charged polyelectrolyte, origami scaffold, information-storage medium, PCR template, sequencing substrate, and payload for mRNA vaccines (s-02, s-03, s-04, s-06).
- Fidelity versus cost: replication at 1000 nt/s with one error per 170 km (s-03), proof reading that buys translational specificity at the price of free energy (s-06), and the closing summary claim that proof reading improves the fidelity of every step (s-07).
- Information and thermodynamics run as a second thread alongside the central dogma: bits stored in charge/magnetisation vs DNA (s-03), Landauer's floor and DNA erasure (s-03), genome size as information content (s-04).
- A recurring comparative framing ("why do we need both?"): DNA vs RNA (s-05), replication vs transcription vs translation (s-02, s-07), positive vs negative regulation (s-07), bacteria vs eukaryotes (s-08, s-09), generation-1 vs generation-3 sequencing (s-03, s-04) — with stability, lifetime and error rate as the recurring axes of comparison.
- Live Vevox polls are used as audience engagement at four points (session IDs 167-885-738, 167-485-738, 167-685-738, plus the joining slide), and the results slides — identical 68.68% on all four compaction options, a permissive majority on sequencing — are used to provoke discussion rather than to teach a fact.
- Sequence-level reasoning grows stepwise: 4³ = 64 codons → 3 reading frames per strand → 6 frames for dsDNA → ORF probability, flagged as exam Questions 1, 2, 3 and 6 (s-05, s-06, s-04).
- The same three-way logic recurs in gene regulation: a DNA/RNA molecule, a regulatory protein that binds it, and an output level that depends on the state of the cell (lac operon truth table, eukaryotic regulons).

## Exercise questions seen
- s-02.md (p-10) — "How can 2 m of human DNA be squeezed into a nucleus of 5 µm diameter?" — printed question on the polyelectrolyte slide — topic: DNA compaction and chromatin
- s-04.md (p-22, p-23) — "Would you let your genome be sequenced?" with the five options (already sequenced / ancestry / potential health issues only / only by a trusted public organisation / under no circumstances) and the tallied results — topic: genetic data privacy and public genome cohorts
- s-04.md (p-24) — exam "Question 6": "Quantifies the information content of the DNA, RNA, and proteome etc." — topic: genome size and information content
- s-05.md (p-30) — exam "Question 3": "Explore the mathematics of alternative genetic codes" — topic: the genetic code
- s-06.md (p-31) — exam "Question 1": "Will allow you to work with the genetic code and translate nucleic acid sequences into protein sequences" — topic: the genetic code
- s-06.md (p-34) — exam "Question 2": "Explore the mathematics and probabilities of finding open reading frames by chance in DNA sequences" — topic: reading frames and open reading frames
- s-07.md (p-39, p-40) — poll question "How is DNA compacted to fit inside the nucleus of the cell?" with the four options (positively charged DNA + negatively charged histones; negatively charged DNA + positively charged histones; high concentration screening electrostatic repulsion; hydrophobic effect) — topic: DNA compaction and chromatin
- s-08.md (p-48) — "When will the lac operon be expressed?" — complete the 4×3 table (Lactose? / Glucose? / High expression?) for Yes|Yes, No|Yes, Yes|No, No|No, all four answers left as "?" — topic: the lac operon
- s-09.md (p-49) — the answered version of that same lac operon table (Yes|No = Yes, all other combinations No) — topic: the lac operon
- s-09.md (p-51) — "How does the RNA polymerase 'know' that a transcription factor is bound to the Enhancer?" — topic: eukaryotic transcription initiation

## Reading gaps
- No page in s-01 to s-09 is an exercise sheet — all nine batches are lecture slides, so no exercise-sheet questions exist in these notes; the ten items above are the only questions and exam call-outs visible in p-01 to p-54.
- s-01.md: the title slide's final word is occluded by white marks and the labels inside the central-dogma figure are illegible; the QR code payload cannot be read; the pea counts and the 60/40 % split are visual estimates, not printed values.
- s-02.md: the body text under the four scientist portraits is only partly legible; the origami bar chart has no readable ticks and the grey scale-bar label is unreadable, so no scale can be given for panels A–D; the nucleus insets' captions and two of four callout labels are illegible; the seven-nucleosome count comes from the drawing.
- s-03.md: the FedEx photo's credit box is illegible; the promised energy comparison on the "energy of storing a bit" slide is deferred to a slide not in this batch (the sentence ends in an ellipsis); on the Landauer slide the glyph between k_B and RT prints as a missing-glyph box and the word in "Within 1 ___ of Landauer's limit" is illegible; the PCR legend box is unreadable; almost all labels in the Alberts "Figure 3.1" infographic are illegible; the base-letter column of the Illumina graphic is only partly legible.
- s-04.md: the nanopore figures carry no numeric labels; the Color Genomics card sub-line and MRC IEU fine print are unreadable; the poll screenshot was captured before voting so its 0% column carries no information, and the results overlay crops the fifth bar; the trailing clause of the genome-size caption ("or less than one percent of the total amount of DNA on Earth") is low-confidence; many organism labels and the λ-phage parenthetical are illegible; no per-organism genome size is printed anywhere.
- s-05.md: the laboratory photo caption is illegible; the amino-acid names, three-letter and one-letter codes and band labels in the reference chart are illegible, so only the band structure and counts survive; the p-30 caption's "4³ = 16" contradicts the slide body's "4³ = 64" and is not explained.
- s-06.md: the codon-table colour-legend swatches and the smallest codons are at the edge of legibility; on the proof-reading slide the two stacked numerical annotations (10² × 10⁻⁶ and a partly illegible 10³ × term) and the small numerals in the first scheme are unreliable; the mRNA sequence tail and the exact positions of the red "Stop" labels are only partly legible; the mRNA-vaccine cell's fine-print labels are too small to transcribe.
- s-07.md: all node labels in the regulatory network diagram are illegible; the copyright holder in the Figure 11.3 attribution is only partly legible; whether the identical 0% / 68.68% poll readouts are real results or a widget artefact cannot be determined from the pages.
- s-08.md: the colour-to-element mapping on the lac operon map is not printed (no legend); the printed state notations on the two lactose-present slides ($L = 0$) contradict their titles and the transcript does not say whether this is a typo or a different meaning of L; the quiz table's answer column is blank, so the correct answers must be derived from the four state slides.
- s-09.md: the small rectangle under the grey logic block on the lac operon schematic carries an illegible short label; all fine-grained labels inside the six-panel eukaryote regulation figure are illegible (only the panel markers 1–6 read); the far-left stacked label "ERC / Gene A / Promoter" is ambiguous.
