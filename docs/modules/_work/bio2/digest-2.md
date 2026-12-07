# BIO2 — survey digest, part 2

Covers bio2 pages p-55 to p-94 and the BIO2 exercise sheet ex2 p-1 to p-5 (notes s-10 to s-17). Part 1 (digest-1.md) covered p-01 to p-54; the exam-relevant exercise material sits entirely in this half.

## Candidate topics

### Co-regulation, regulons, and predicting regulatory effects
- Sources: s-10.md
- Covers: A single environmental signal such as drought stress triggers synthesis of one transcription factor, and that factor binds many target promoters, so a group of otherwise unrelated genes is switched on together as a co-regulated regulon. The slide walks the cascade from the TF gene through transcription, translation and the protein back to three target promoters. A second slide introduces machine learning on regulatory DNA: AlphaGenome takes sequence input and predicts molecular properties at multiple resolutions, with chromatin accessibility and total RNA as its output heads.
- Quantitative content: 1 TF gene, 3 target genes (Gene A, Gene B, Gene C), 3 regulatory arrows, 1 promoter and 1 mRNA per cassette; no numeric biology and no legible model numbers.
- Figures: regulon schematic (upper DNA bar with TF gene cassette, RNA polymerase, transcription arrow, nascent RNA spiral, ribosome and TF protein; lower bar with Gene A/B/C cassettes; three colour-matched arrows fanning out to three proteins); "HOW LIFE WORKS" book cover credited to Philipp Ball; AlphaGenome article screenshot with an illegible byline, four illegible abstract bullets, a four-swatch legend and two horizontal bar charts titled "Chromatin" and "RNA (TOTAL)" (the slide's left panel is an empty placeholder box).

### Epigenetics: methylation, histone modification and acetylation
- Sources: s-10.md
- Covers: Expression can be switched without changing sequence, by chemical marks on chromatin: DNA methylation, covalent histone modification and acetylation. Acetylation is drawn as a reversible reaction driven by the co-factors Acetyl-CoA and NAD⁺ through the enzymes HAT and HDAC, and by repositioning histone tails so a different mark is exposed. Two named marks are contrasted, H3K27me3 (repressive) and H3K4me3 (activating).
- Quantitative content: ~1.7 turns of DNA around the nucleosome core; HAT/HDAC, Acetyl-CoA, NAD⁺; 5 panels labelled (a)–(c) left and (a)/(b) right.
- Figures: nucleosome with DNA wrapped around histones; DNA methylation panel with "DNA Methylase" and a boxed (illegible) state legend; covalent histone modification panel with tail marks and a movement arrow; reversible HAT/HDAC reaction scheme; histone-tail repositioning diagram labelling H3K27me3, H3K4me3, Nucleosome and Chromatin; a smoking-exposure/DNA-methylation paper citation.

### DNA as an information-storage medium
- Sources: s-10.md
- Covers: DNA's storage density in bits per gram is rising exponentially, faster than comparable information-technology metrics, which makes it a candidate archival medium. Three trajectories are contrasted — transcription per base pair, reading DNA and writing DNA — with writing the slowest and therefore the weakest line. The economics are then argued: world data production grows exponentially while the DNA storage market is still small, so DNA may become competitive towards the end of the decade, especially for long-term (decades) storage, being slow but energy efficient, stable and a universal modality.
- Quantitative content: y-axis "Stored bits per gram", log ticks 1e+03, 1e+05, 1e+07, 1e+09; x-axis years 1970–2020; ~1e+05 → ~1e+09 bits/g (transcription per bp, from ~1970); ~1e+05 → ~1e+09 (reading DNA, from ~mid-1980s); ~1e+05 → ~1e+08 (writing DNA, from ~1990).
- Figures: log-linear "Moore's Law vs. DNA" line graph with three straight rising lines; DNA helix wound on a barrel/spool with inward arrows at both ends; world data-production filled area chart (hockey stick); grouped bar chart of the DNA storage/write market size in $ billions; red callout box "Question 4 — Quantifies the information content of DNA".

### Module summaries and take-home messages
- Sources: s-10.md, s-16.md
- Covers: "Summary – Part II" closes the regulation half of the module with six bullets (regulation is necessary; related-function genes form operons; expression can be suppressed or activated; one TF can regulate many genes; epigenetics acts via methylation and histone acetylation; DNA is a high-density storage platform). "Summary – Part III" closes the biotechnology half (sustainable bio-based production; cell factories make proteins, chemicals and bioactive compounds; synthetic biology extends host-cell capability; CRISPR/Cas gives precise targeted modification; applications to genetic disease and sustainable food), closing with "Biology has truly become an engineering discipline!". The take-home slide names three messages: the central dogma (DNA → RNA → protein with proof reading), tight regulation of expression, and the ability to sequence and edit whole genomes.
- Quantitative content: 6 bullets per summary slide; 3 take-home bullets; slide footer "Autumn 2026", "27020 - Bioengineering", printed page 50.
- Figures: none — both summary slides and the take-home slide are text-only (the take-home title is printed in red).

### Why are genes clustered as operons?
- Sources: s-11.md
- Covers: A live Vevox poll asks the class why genes are clustered in operons, offering four competing explanations: a hierarchical cascade in which one gene encodes the transcription factor for another; related functions whose products are needed together; the convenience of transcribing several genes at once; and unrelated functions coexisting without interference. The results slide prints the same value on all four bars, so the outcome is a prompt for discussion rather than a measured fact. It is the natural follow-up to the lac-operon material in part 1.
- Quantitative content: 0% on all four options before voting, 80.88% on all four on the results slide (likely a widget artefact); Vevox ID 167-485-738; "360° Bio" badge.
- Figures: four horizontal Vevox response bars with percentage readouts; results slide with short equal red fills and a grey "RESULTS SLIDE" banner.

### Recombinant DNA: requirements, isolation workflow and the chemistry of joining
- Sources: s-11.md, s-12.md
- Covers: The deck turns to deliberate genetic change, contrasting an "Original sequence" with a "New sequence" and listing what a recombinant-DNA workflow must do: insert, delete, sequence, cut and paste, deliver into cells, verify, and replicate alongside the host genome. The isolation flow is then built step by step from bacterial DNA cut with restriction enzymes, through insertion of a gene of interest into a plasmid vector, to ligase joining the pieces into a circular recombinant plasmid made in vitro; a caption notes that restriction enzymes cut well-defined pieces for insertion into vectors such as plasmids with multiple cloning sites, and that molecular "cloning" means something different from cloning Dolly. The chemistry is then explained by pointing to the cell's own use of the same bond-forming reaction: ligase catalyses phosphodiester bond formation, the reaction that joins Okazaki fragments on the lagging strand during replication. Note that the slide heading prints "Lipases" where ligase is meant.
- Quantitative content: none — ~15 colour blocks per sequence strip is a counted visual, not a printed value; only 5′/3′ strand labels and "NTP" on the chemistry slide.
- Figures: two stacked DNA-sequence schematics ("Original sequence" / "New sequence") with colour blocks and base letters; square photograph of a DNA-origami model (coloured folded tile sheet crossed by pale scaffold helices); full-slide assembly flow diagram — Bacterial DNA → "Cut with Restriction enzymes" → scissors icon with "Fragments & recombinant DNA are obtained" → Vector 1 / Vector 2 → "Vector 1 + Vector 2" → Ligase icons → double-stranded DNA with two "gene" boxes → circular plasmid marked "In vitro (performed outside the cell, synthetically)"; two diagonal beaded polymer chains with NTP circles and a red condensation arrow; vertical replication-fork schematic labelled Helicase, Top strand, Okazaki fragment, 5′, 3′.

### Cloning vectors, blue-white screening and transformation
- Sources: s-12.md
- Covers: A cloning vector combines selectable antibiotic-resistance markers with a single restriction/insertion site, so successful insertion is scored both by acquired resistance and by blue-white screening for a disrupted lacZ. The plasmid map is annotated feature by feature (lacI, M13, BamHI, HindIII, tetR, ori, AmpR, Pol I, "Restriction sites for insertion enzymes"), and the plate photo shows the blue/white colony result. The second half asks how the DNA gets expressed: circular plasmid DNA is taken up episomally and propagates independently of the chromosome, while linear DNA integrates into the chromosome at low frequency; competence can be created by temperature shock (bacteria) or electroporation (eukaryotes).
- Quantitative content: none — outcomes are categorical (Resistant, Blue, White); "Low frequency" is qualitative.
- Figures: annotated circular plasmid map; two stacked pre-/post-insertion vector maps with a red BamHI site; photograph of a circular agar plate with a lawn and central halo; a four-column screening table (DNA taken up by plasmid | ampR | Phagemid for helper phage | lacZ / insert); left circular-DNA transformation schematic (Uptake → Expression → daughter cell, Chemical transformation / Electroporation); right linear-DNA schematic with "Integration into the chromosome" and "Low frequency".

### CRISPR/Cas9 mechanism: from CRISPR array to a cut target
- Sources: s-12.md
- Covers: One left-to-right diagram carries the whole mechanism: a CRISPR array of repeats and spacers (next to the Cas operon) is transcribed into pre-crRNA, matured into crRNA plus tracrRNA, loaded into Cas9, and used with a PAM to find and cut a matching target DNA duplex. Cas9's nuclease domains HNH and RuvC are labelled with the catalytic residues D10 and D14, and the displaced strand is named. The system is presented as an adaptive immune system of Streptococcus pyogenes.
- Quantitative content: "ATG" marked mid-strand in the target; D10 and D14 catalytic residue positions; 5′/3′ ends; HNH, RuvC; the caption's "Cas 10"; no equations.
- Figures: the five-stage Cas9 mechanism diagram (CRISPR array with spacers and Cas operon → hairpin CRISPR RNA and pre-crRNA → mature crRNA + tracrRNA → Cas9/crRNA complex with HNH/RuvC/D10/D14 → PAM-adjacent target duplex with "DNA target site", "Cas9 cuts here", "Displaced strand"); a Cas9 C-shaped enzyme diagram on p-71 labelled Cas9, Nuclease, Other domain, gRNA, DNA, Cleavage and a red "Off target" arrow.

### CRISPR/Cas as a routine tool, and the 2020 Nobel Prize
- Sources: s-12.md
- Covers: The tool is framed as a defence system repurposed: it can insert or remove DNA exactly where you want, provided you know the sequence, and it creates a site-directed double-stranded hole in the chromosome into which new DNA can be placed. The slide frames this as the "democratization of genetic engineering" — gene editing and gene regulation now work across many species, fast enough to cut a genome at any desired location once Cas9 plus guide RNAs are delivered — the achievement recognised by the 2020 Nobel Prize in Chemistry for Emmanuelle Charpentier and Jennifer A. Doudna.
- Quantitative content: 2020 (Nobel year, printed three times); 2 portraits; no other numbers.
- Figures: CRISPR/Cas programme banner (3-D molecular rendering of DNA with Cas9/gRNA over a two-column link panel "CRISPR-Cas download:" / "CRISPR-Cas application:"); paired portraits of Charpentier and Doudna captioned "Nobel Prize in Chemistry 2020".

### CRISPR applications and the first FDA-approved gene therapies
- Sources: s-13.md
- Covers: CRISPR is presented as multi-purpose — basic research (disease models, gene editing, gene silencing), diagnostics and therapeutics (cancer, sickle cell disease, HIV, blindness, cystic fibrosis) and the generation of GMOs — with many diseases traced to a single point mutation causing one wrong amino acid. Somatic editing proceeds while germline and embryo editing is ethically blocked. The worked example is sickle cell disease: on 8 December 2023 the US FDA approved the first cell-based gene therapies for it, Casgevy (the first approved treatment to use novel genome-editing technology) and Lyfgenia, for patients aged 12 years and older.
- Quantitative content: "often a single point mutation (1 wrong amino acid)"; 8 December 2023; patients 12 years and older; 2 approved therapies.
- Figures: three-panel stacked DNA-helix renderings (normal → mutated → edited) with a Cas protein inset, panel tags illegible; FDA news-release webpage screenshot with a 5-button share strip.

### Germline editing, He Jiankui and the CCR5 delta 32 affair
- Sources: s-13.md
- Covers: The naturally occurring CCR5 delta 32 loss-of-function variant, which disables one mechanism of HIV infection, was deliberately introduced into human embryos by He Jiankui. His post at Southern University of Science and Technology in Shenzhen was terminated on 21/12/2019 and he was sentenced to 3 years jail on 30/12/2019. The slide raises the risk of rogue biotechnology and novel bioweapons.
- Quantitative content: 21/12/2019 (post terminated); 3 years jail, 30/12/2019; CCR5 delta 32.
- Figures: cropped web-article page with a portrait of He Jiankui speaking into a microphone and a right-hand link column; the accompanying article headline "Gene edits to CRISPR babies might have shortened their life expectancy".

### Cell factories: engineered microorganisms as industrial producers
- Sources: s-13.md, s-14.md
- Covers: Engineered microorganisms act as cell factories, converting a cheap substrate into a valuable product at industrial scale — insulin and washing enzymes — a technology already proven and central to Danish industry (Novo Nordisk, Novozymes). The clinical half of the same idea is a catalogue of approved recombinant proteins matched to their production host, with three proteins each from E. coli, S. cerevisiae and Chinese hamster ovary cells. The slide caption makes the shift explicit: insulin used to be extracted from pig pancreas and hGH from calf brains; now they are made by bacteria.
- Quantitative content: 9 protein rows over 3 production hosts (3 × E. coli, 3 × S. cerevisiae, 3 × CHO); no measured quantities.
- Figures: process flow diagram ("Cheap / substrate" → bioreactor pictogram with microorganisms → "Product, e.g. Insulin or Washing enzymes"); photograph of a stainless-steel bioreactor with a person for scale; photograph of a fermentation hall of tall tanks with workers for scale; the Table X.1 of recombinant proteins (Name of Protein | Organism or Cell Type in Which it is Produced | Used in treatment of) — insulin/E. coli/diabetes, hGH, interferons, hirudin, glucagon, HBsAg, Factor VIII, erythropoietin, tPA.

### GMOs and transgenic crops: golden rice and salt tolerance
- Sources: s-14.md
- Covers: Two transgenic-crop engineering strategies are shown: enriching nutrition via β-carotene in golden rice to address vitamin A deficiency in Africa and Asia, and engineering salt tolerance for land ruined by years of irrigation in dry climates. A speaker-note band argues that GMOs matter more as drought, salinization, flooding and heat waves make conventional cropping harder, and that nutrition and pest/disease resistance can be enhanced.
- Quantitative content: "40%" annotated on the two-potted-plant photograph, arrow pointing at the shorter, sparser, yellow-green plant (meaning — growth, yield or otherwise — is not stated).
- Figures: three adjacent kernel close-ups on black backgrounds progressing grey-white → golden-yellow → orange, labelled "Wild type", "Golden rice 1", "Golden rice 2" (with a stray "cotton" label); two potted rice plants side by side, tall dense green versus stunted yellow-green with the 40% annotation.

### Engineered organisms in food and materials
- Sources: s-14.md, s-15.md
- Covers: Four commercial examples show engineered organisms already in products. A plant-based burger is flavoured with yeast-produced heme; Perfect Day sells recombinantly expressed dairy proteins (caseins and whey) with the claim that they can be tailored to be more than real dairy; AgroBrewers uses CRISPR-engineered yeast to make hop flavour components, giving beer flavour at a lower environmental footprint than hopped beer; and engineered organisms produce spider-silk protein for textiles. A live poll asks whether the class would eat GMOs, splitting roughly three ways.
- Quantitative content: 0% before voting and 86.00% printed on all three GMO poll options; Vevox ID 187-685-738.
- Figures: green burger promotional graphic with a Danish flag and a "BURGERS" wordmark; skeletal chemical structure of heme with a red-highlighted fragment; Perfect Day website screenshot with nav "MILK / MOZZARELLA / MY PROTEIN / BETA-LACT..." and the headline "IT'S A PERFECT DAY TO CHANGE THE WORLD."; four glasses of beer under the headline "A CRISPR approach to greener beer" with the AGROBREWERS wordmark; two product photographs (a mechanical limb/brace device and a yellow-green windbreaker) with a silkthreads.com link; vertical photograph of blue recombinant silk filaments spun from a metallic nozzle onto a spool.

### Synthetic biology: whole-pathway engineering and its foundations
- Sources: s-15.md, s-16.md
- Covers: Synthetic biology is moving from single-gene pathways to full enzyme-by-enzyme reconstruction of a complex natural-product pathway in engineered yeast cell factories — the vinblastine supply chain, in which a microbial supply chain produces the anti-cancer drug. The foundations are then set out as four stacked disciplines: legacy genetic manipulation (recombinant DNA, PCR, automated sequencing) under a "Legacy technologies" brace, automated construction of made-to-order DNA, standards like interfaces and APIs (assembly, representation, modelling standards), and abstraction via standard representations (composite devices, modularity), with iGEM BioBricks as the worked example. A student iGEM project closes the thread: engineered Pseudomonas putida biomanufactures the siderophore pyoverdine, with protein engineering of PvdC to improve thermostability and activity.
- Quantitative content: DOI 10.1038/s41586-022-05161-3; Received 12 April 2023, Accepted 27 July 2023, Published online 18 August 2022 (out of sequence as printed); Zhang et al., Nature 2022; 4 foundations; 12 sponsor logos on the closing DTU Building Science slide (founding year 2004).
- Figures: Nature article landing page for "A microbial supply chain for production of the anti-cancer drug vinblastine" with DOI, dates and long author list; multi-panel biochemical reaction scheme with colour bands (pale blue top, pale yellow middle-left, pale pink lower-right) and enzyme-labelled arrows, captioned "Zhang et al., Nature 2022"; "Foundations of Synthetic Biology" outline slide with the iGEM logo; iGEM DTU BioBuilders flow chart in seven stages (feedstock bale → "Purified substrate" → "Toxic waste preconditioning" → recycling loop → "Degradation and Spilling" → "Product purification" → "Hepatocyte").

### Exercise Q1: encoding a peptide with DNA
- Sources: s-16.md
- Covers: The exercise sheet opens with its conventions: order-of-magnitude answers with one or two significant figures, arrows marking parts that map to DTU Learn quiz questions, and unlinked parts as discussion questions. The recurring constants are given: 4 bases and 64 codons, 3 stop codons, ATG (AUG in RNA) as start codon, 20 proteinogenic amino acids, Avogadro's number and the bits-per-symbol rule. Question 1 asks for one DNA sequence encoding the peptide MVRVAINGFG* and then for how many different DNA sequences could encode it, using the RNA codon table in the appendix but answering in DNA bases (A, T, G, C).
- Quantitative content: $N_A = 6.02\cdot10^{23}\ \mathrm{mol}^{-1}$; 1 byte = 8 bits; $\log_2 N$ bits per symbol; 2 bits per nucleotide, 5 bits per amino acid; $2^4 = 32 \geq 20$ as printed (the exponent is really 5); 4 bases, 64 codons, 3 stop codons, 20 amino acids; 10 residues + stop.
- Figures: 4-column amino-acid table (Codon | Amino acid | Codon | Amino acid) listing the 20 residues by one-letter code, captioned "The one-letter and three-letter codes for the amino acids in this peptide" (only full names are printed).

### Exercise Q2: how often does chance produce an ORF?
- Sources: s-16.md, s-17.md
- Covers: The second question estimates how often an open reading frame arises by chance, ignoring introns. Part 2a builds the probability for a 90-nucleotide (30-amino-acid) ORF from three factors — the first codon must be ATG, the next 29 must not be stops, and the following codon must be a stop; 2b repeats it for a typical 300-amino-acid protein; 2c asks how many chance ORFs to expect in a ~4-million-base-pair bacterial genome, remembering the factor of 2 for the two strands and ignoring edge effects. Part 2d then asks the student to find the ORF in a printed 108-nucleotide sequence and say how long the longest ORF would be; the answer requires reading across the line breaks. Derived answer for checking only: 31 amino acids from the first ATG (ending TAG) and 7 from the second (ending TAA).
- Quantitative content: $P(\text{start}) = 1/64$; $P(\text{stop}) = 3/64$; $P(\text{not stop}) = 1 - 3/64$; 90 nt = 30 aa; 29 internal codons; 300 aa typical protein; ~4 million bp genome; factor of 2; 108 nucleotides printed (37+40+31 counted from the print).
- Figures: three reading frames of one DNA strand (lines offset by one base, magenta ATG boxes, red in-frame stop boxes) — the small type is not reliably legible; the three-line monospaced DNA block on ex2 p-3 (TTGTATGAGTGTGTCTACCGCAAGAGGTCCTGATGTC / GTTTCTCCGGGTTCATTAACGGAGTTTGAGGGTTCCAAAT / CTCGTCACAGTGAAAGTAAGTAGGTACTTTA).

### Exercise Q3: the size of the sequence space
- Sources: s-17.md
- Covers: Question 3 explores combinatorics. Part 3a asks how long a codon would have to be if the genetic code used only 2 distinct bases but still had to encode 20 amino acids. Part 3b asks how many distinct amino acid sequences of length 4 exist. Part 3c asks the student to order four quantities from smallest to largest: amino-acid sequences of length 2, DNA sequences of length 3, amino-acid sequences of length 4, and DNA sequences of length 5. This is the exercise-sheet counterpart to the exam call-out on alternative genetic codes seen in part 1.
- Quantitative content: $2^5 = 32 \geq 20$; 2 bits per nucleotide, 5 bits per amino acid; the four counts to order are $20^2$, $4^3$, $20^4$, $4^5$.
- Figures: none beyond the shared 4-column amino-acid table and the appendix codon table (see the Q1 and Q4 entries).

### Exercise Q4: the information content of a cell
- Sources: s-17.md
- Covers: Question 4 asks how much information is needed to describe a living cell and works through E. coli: the genome, the transcriptome, the proteome and the metabolome, then asks how the estimate changes for a human cell. The counting rule is stated first — 2 bits per nucleotide, 5 bits per amino acid, $\log_2 N$ bits (rounded up) for a copy number up to N, and 8 bits = 1 byte. Sub-question 4a also asks for the data density in gigabytes per cubic metre and then asks the student to compare it with a modern SSD. The exercise ends with three unlinked "Discuss" prompts, including why the ribosome count needed is so much larger than the number of mRNA transcripts present.
- Quantitative content: 4.6 million bp (E. coli genome), 1 µm³ cell volume, 0.5% of cell weight is DNA, 6.3 billion bp (human cell), 50 µm cell sphere, 10 µm nucleus sphere, ~1800 transcripts, max transcript copy number ~3, 1000 nt average transcript, ~4400 protein-coding genes, ~2300 proteins expressed, 300 000 max protein copy number, ~3 million protein molecules per cell, 300 aa average protein, 24 min division time, 15 aa/s ribosome rate, 100 most common small species, >10⁶ to ~100 molecules per cell, 1 µm³ = 10⁻¹⁵ L.
- Figures: the appendix RNA codon table — a full 8×8 grid colour-coded by first/second/third letter with a "GENETIC CODE TABLE" banner, "Stop" in the stop cells and the AUG/Met cell highlighted.

## Formulas seen
- $N_A = 6.02\cdot10^{23}\ \mathrm{mol}^{-1}$ — s-16.md (ex2 p-1) — Avogadro's number, a recurring constant for the exercise sheet
- 1 byte = 8 bits — s-16.md, s-17.md — byte/bit conversion used throughout the information budget
- $\log_2 N$ bits (rounded up) — s-17.md (ex2 p-3) — bits needed to encode a copy number up to N
- $2^5 = 32 \geq 20$ — s-16.md, s-17.md — 5 bits per amino acid (printed as $2^4$ in ex2 p-1; the exponent is illegible)
- 2 bits per nucleotide; 5 bits per amino acid — s-16.md, s-17.md — the two conversion constants for DNA and protein
- $P(\text{start}) = 1/64$ — s-16.md (ex2 p-2) — probability that the first codon of an ORF is ATG
- $P(\text{stop}) = 3/64$ — s-16.md (ex2 p-2) — probability that a codon is one of the three stop codons
- $P(\text{not stop}) = 1 - 3/64$ — s-16.md (ex2 p-2) — probability that an internal codon is not a stop
- 90 nucleotides ⇔ 30 amino acids — s-16.md (ex2 p-2) — ORF length in Question 2a (the stop is not counted)
- $2^k \geq 20 \Rightarrow k = 5$ — s-17.md (ex2 p-3) — codon length for a 2-base alternative genetic code (Question 3a)
- $20^2,\ 4^3,\ 20^4,\ 4^5$ — s-17.md (ex2 p-3) — the four sequence-space counts to order in Question 3c
- $1\ \mu\mathrm{m}^3 = 10^{-15}\ \mathrm{L}$ — s-17.md (ex2 p-5) — cell-volume conversion used for metabolome concentrations (4e)
- Acetyl-CoA + histone --HAT--> acetylated histone --HDAC--> deacetylated histone + NAD⁺ + Acetyl-CoA — s-10.md (p-57) — the reversible histone acetylation reaction
- phosphodiester bond formation by ligase — s-12.md (p-67) — the reaction that joins Okazaki fragments on the lagging strand and that restriction/ligation borrows

## Numbers worth quoting
- ~1.7 turns of DNA around the nucleosome core — s-10.md (p-57)
- 1e+03 / 1e+05 / 1e+07 / 1e+09 bits per gram; 1970–2020 — s-10.md (p-58) — log-axis ticks and years of the Moore's Law vs DNA plot
- ~1e+05 → ~1e+09 bits/g (transcription per bp, ~1970→2020); ~1e+05 → ~1e+09 (reading DNA, from ~mid-1980s); ~1e+05 → ~1e+08 (writing DNA, from ~1990) — s-10.md (p-58)
- 2020 — Nobel Prize in Chemistry for Charpentier and Doudna — s-12.md (p-72)
- 8 December 2023, 12 years and older, 2 therapies (Casgevy, Lyfgenia) — s-13.md (p-74)
- CCR5 delta 32; 21/12/2019 (post terminated); 3 years jail on 30/12/2019 — s-13.md (p-75)
- 9 protein rows over 3 production hosts (3 × E. coli, 3 × S. cerevisiae, 3 × CHO) — s-14.md (p-79)
- 40% — annotation on the stunted rice plant — s-14.md (p-80)
- DOI 10.1038/s41586-022-05161-3; Received 12 April 2023 / Accepted 27 July 2023 / Published online 18 August 2022; Zhang et al., Nature 2022; 2004 (DTU Building Science "since its inception") — s-15.md (p-87, p-88, p-90)
- 10 residues + stop (M V R V A I N G F G *) — s-16.md (ex2 p-1)
- 90 nt = 30 aa; 300 aa typical protein; ~4 million bp genome; factor of 2 — s-16.md (ex2 p-2); 108-nucleotide DNA block for Question 2d — s-17.md (ex2 p-3)
- 4.6 million bp (E. coli), 1 µm³ cell, DNA ≈ 0.5% of cell weight — s-17.md (ex2 p-4)
- 6.3 billion bp (human cell), 50 µm cell sphere, 10 µm nucleus sphere — s-17.md (ex2 p-4)
- ~1800 transcripts, max transcript copy number ~3, 1000 nt average transcript — s-17.md (ex2 p-4)
- ~4400 protein-coding genes, ~2300 proteins expressed, 300 000 max protein copy number, ~3 million protein molecules, 300 aa average protein, 24 min division, 15 aa/s ribosome — s-17.md (ex2 p-4)
- 100 most common small species, >10⁶ to ~100 molecules per cell, 1 µm³ = 10⁻¹⁵ L — s-17.md (ex2 p-5)
- 80.88% / 89.89% / 86.00% — identical readouts printed on all options of the three live polls — s-11.md, s-13.md, s-15.md

## Cross-cutting threads
- The module's arc runs from information flow (part 1) through regulation to deliberate editing of that flow and then to production, closing on "Biology has truly become an engineering discipline!" and the three take-home messages (s-10, s-16).
- Information content is the spine of the exam half: p-58's red "Question 4" call-out ("Quantifies the information content of DNA") points straight at ex2 Question 4, which budgets bytes for genome, transcriptome, proteome and metabolome (s-10, s-17).
- Recombinant DNA is the enabling technology and CRISPR its precise successor: cut-and-paste with restriction enzymes and ligase → selectable vectors → a site-directed double-stranded hole (s-11, s-12, s-13); E. coli versus the human cell recurs as the comparison axis, first in the industrial and clinical examples and then in the exercise sheet's information budget (s-13, s-17).
- Engineered organisms as cell factories run as one commercial chain: Novo Nordisk insulin and washing enzymes → the approved recombinant-protein table → golden rice → burgers, dairy and beer → spider silk → vinblastine (s-13, s-14, s-15).
- Ethics and governance surface three times — the audience poll on gene editing, the He Jiankui germline case, and the GMO-eating poll — each followed by a results slide whose identical percentages undercut the numbers (s-13, s-14, s-15).
- Every claim is anchored in a named source — Nature papers, an FDA press release, the Taniguchi/Soufi/Bennett primary literature, openstax and YouTube links — so the website can cite rather than assert (s-12, s-13, s-15, s-17).

## Exercise questions seen
- s-16.md (ex2 p-1, Q1) — "You want to engineer an E. coli strain to produce a peptide with the amino acid sequence" M V R V A I N G F G * (* = stop) — topic: encoding a peptide
- s-16.md (ex2 p-1, 1a) — "Give one DNA sequence that encodes this peptide" — topic: encoding a peptide
- s-16.md (ex2 p-1, 1b) — "How many different DNA sequences could encode this same peptide?" (hint: count codons per position, combine, include the stop) — quiz BIO2-01 — topic: encoding a peptide
- s-16.md (ex2 p-2, 2a) — chance of a 90-nt (30 aa) ORF from three factors (start / 29 non-stop / stop) — quiz BIO2-02 — topic: chance ORFs
- s-16.md (ex2 p-2, 2b) — repeat the calculation for a typical 300-amino-acid protein — quiz BIO2-03 — topic: chance ORFs
- s-16.md (ex2 p-2, 2c) — how many chance ORFs in a ~4 million bp genome, short and typical, with the factor of 2 for both strands, ignoring edge effects — quiz BIO2-04 and BIO2-05 — topic: chance ORFs
- s-16.md (ex2 p-2, 2d) — "Find the ORF" (heading only here; the body continues on ex2 p-3) — topic: chance ORFs
- s-17.md (ex2 p-3, Q2 continued) — "The sequence below contains one or more ORFs. If the longest one were translated, how many amino acids long would the resulting protein be?" (108-nt printed sequence; hint on ATG then TAA/TAG/TGA) — quiz BIO2.06 — topic: chance ORFs
- s-17.md (ex2 p-3, 3a) — how long must a codon be with only 2 distinct bases encoding 20 amino acids — quiz BIO2.07 — topic: size of the sequence space
- s-17.md (ex2 p-3, 3b) — "How many distinct amino acid sequences of length 4 are there?" — quiz BIO2.08 — topic: size of the sequence space
- s-17.md (ex2 p-3, 3c) — order four quantities from smallest to largest (amino-acid sequences of length 2; DNA sequences of length 3; amino-acid sequences of length 4; DNA sequences of length 5) — quiz BIO2.09 — topic: size of the sequence space
- s-17.md (ex2 p-3, Q4 preamble) — "How much information would you need in order to describe a living cell?" plus the two "How to count information" rules — topic: information content of a cell
- s-17.md (ex2 p-4, 4a) — E. coli genome 4.6 million bp: how many bytes of information, and the data density in gigabytes per cubic metre for a 1 µm³ cell — quiz BIO2-10 and BIO2-11 — topic: information content of a cell
- s-17.md (ex2 p-4, 4a Discuss) — look up the capacity and physical size of a modern SSD and compare its data density with the calculated value (DNA ≈ 0.5% of an E. coli cell's weight) — topic: information content of a cell
- s-17.md (ex2 p-4, 4b) — human cell 6.3 billion bp: how many gigabytes, the density if spread through a 50 µm cell sphere, and the factor gained by packing DNA into a 10 µm nucleus — quiz BIO2-12 and BIO2-13 — topic: information content of a cell
- s-17.md (ex2 p-4, 4c) — transcriptome: bytes needed for ~1800 mRNAs (2 bits per nucleotide plus a couple of bits of copy number) — quiz BIO2-14 — topic: information content of a cell
- s-17.md (ex2 p-4, 4d) — proteome: bytes needed (5 bits per amino acid plus bits for a copy number up to 300 000) — quiz BIO2-15 and BIO2-16 — and "How many ribosomes does the cell need?" (3 million protein molecules, 300 aa average, 15 aa/s ribosome, 24 min division) — topic: information content of a cell
- s-17.md (ex2 p-5, Discuss) — "that is far more ribosomes than the roughly 1800 mRNA transcripts present at any one time. How is that possible?" — topic: information content of a cell
- s-17.md (ex2 p-5, 4e) — metabolome: concentrations corresponding to >10⁶ and ~100 molecules per cell in 1 µm³ = 10⁻¹⁵ L, and bytes to describe the metabolome from the top 100 species plus copy number — quiz BIO2-17 and BIO2-18 — topic: information content of a cell
- s-17.md (ex2 p-5, 4f and 4g Discuss) — is more information encoded in the E. coli DNA or in the rest of the cell, what else would need to be included, and how would the estimate change for a eukaryotic cell (e.g. a human one)? — topic: information content of a cell
- s-10.md (p-58) — exam call-out "Question 4 — Quantifies the information content of DNA" — topic: DNA as an information-storage medium
- s-11.md (p-62, p-63) — live poll "Why are genes clustered as operons?" with the four printed options; results print 80.88% on all four — topic: why cluster genes into operons
- s-13.md (p-76, p-77) — live poll "What do you think about the progress in gene editing?" with four options (scary vs exciting vs both vs does not affect me); 89.89% printed on all four — topic: CRISPR applications and ethics
- s-14.md (p-84) and s-15.md (p-85) — live poll "Would you consider eating genetically modified organisms?" with three printed options; 0% before voting, 86.00% on the results slide — topic: GMOs and transgenic crops
- s-11.md (p-64, p-65) — slide title "How to make genetic changes in a cell?" (two slides) — topic: recombinant DNA requirements
- s-12.md (p-69) — slide title "How do we get the DNA expressed in the cell?" — topic: cloning vectors, screening and transformation

## Reading gaps
- s-16.md: the printed exponent in "$2^4 = 32 \geq 20$" is not resolvable (20 amino acids at 5 bits needs $2^5$); the printed table gives only full amino-acid names, not the three-letter codes its caption mentions; the note counts the target peptide as 11 residues although the printed sequence M V R V A I N G F G * shows 10 amino-acid letters before the stop — use 10 residues plus a stop.
- s-16.md: the three-reading-frame DNA figure is set very small; individual codons are not reliably legible and the red-boxed stop codons read as TAC/TGC, which cannot be stops — treat that transcription as uncertain.
- s-17.md: the 108-nucleotide total and the 37/40/31 line split are our own count of the printed block, not printed; the line-width convention is unstated, and the ORF lengths (31 aa and 7 aa) are derived, not printed.
- s-17.md: the batch was specified as six pages but contains only three; no ex2 p-6 exists in the repo, so the exercise sheet ends at ex2 p-5 and Question 2d's body (plus any later question) is not available.
- s-17.md: the codon-table graphic's exact left-to-right column order and third-letter row order could not be resolved, though the codon→amino-acid pairings are legible.
- s-10.md: p-56 AlphaGenome results are entirely unreadable (byline, bullets, legend, both charts' axes) — no performance numbers exist for that topic; the p-57 methylation legend and p-59 chart ticks and bar values are also illegible, and the p-58 line endpoints are read off the plot.
- s-11.md: base letters on the original/new sequence strips are illegible (and the black block's identity unknown); on p-66 the "HMH gene" label and "Genetically Engineered Enzyme" are only partly legible and the arrow topology is inferred from position.
- s-12.md: the blue-white screening table's extracted rows are misaligned and cannot be reconstructed cell by cell — only the Resistant/Blue/White pairing is defensible; the p-70 Cas-operon gene names and the p-72 banner items are illegible.
- s-13.md: p-73 panel tags are illegible so the normal/mutated/edited reading comes from the transcript; on the p-77 results slide the drawn bar fills visibly disagree with the printed 89.89%.
- s-14.md: the p-80 speaker-note band is garbled in the source text layer (including an unintelligible "Turmeric: Rice than it is Clostridium" span) and the meaning of the "40%" arrow is not stated; the stray "cotton" label has no stated link to the three photographs.
- s-15.md: every compound, enzyme and legend label in the p-88 pathway scheme is too small to read; p-87's printed dates are internally out of sequence; p-90's boilerplate and link list are only partly legible.
- Across s-11.md, s-13.md and s-15.md: every poll prints an identical percentage on all options (80.88%, 89.89%, 86.00%) — treat as a Vevox rendering artefact, not real data.
