# BIO2 slides, part 3

## Sources read
- docs/modules/_pages/bio2/batch-07-6.md (p-37 … p-42)
- docs/modules/_pages/bio2/batch-08-6.md (bio2 p-43 … p-48)
- docs/modules/_pages/bio2/batch-09-6.md (bio2 p-49 … p-54)
- docs/modules/_pages/bio2/batch-10-6.md (p-55 … p-60)
- docs/modules/_pages/bio2/batch-11-6.md (bio2 p-61 … p-66)
- docs/modules/_pages/bio2/batch-12-6.md (bio2 p-67 … p-72)

## Slides

### p-37 — Summary – Part I
Recap of the central dogma as four top-level bullets (central dogma, replication, transcription, translation) each with indented mechanism lines (DNA polymerase, RNA polymerase, ribosomes). It closes with a detached bold line: "Proof reading processes improve the fidelity of all steps of the central dogma".
- Equations: $\text{DNA} \rightarrow \text{RNA} \rightarrow \text{Protein}$ (arrow chain; reverse Protein → DNA/RNA never happens; retroviruses the exception) — none other
- Quantitative: no — text-only recap

### p-38 — 5 min break
Single centred line "5 min break" on an otherwise empty white slide. A timing card, not content.
- Equations: none
- Quantitative: no

### p-39 — How is DNA compacted to fit inside the nucleus of the cell?
Live Vevox poll (Join at: vevox.app, ID: 167-685-738) with four multiple-choice statements on DNA compaction, each with an empty response field and a 0% readout. Options 1 and 2 are a deliberate sign-swapped pair (DNA positive/histone negative vs DNA negative/histone positive).
- Equations: none
- Quantitative: no — 0% readouts are response counts, not content

### p-40 — How is DNA compacted to fit inside the nucleus of the cell? (Results slide)
Same poll in its results state (button now reads "Results slide"), with a grey "RESULTS SLIDE" banner over the lower slide. All four mutually exclusive answers carry the identical value 68.68%, so the poll conveys no discrimination.
- Equations: none
- Quantitative: no — 68.68% on each of the four options (p-40)

### p-41 — Gene regulation – why is it important?
Substances must be produced in the right quantities (cell to survive, to compete, to fit a task such as "e.g. pancreas in humans"), and regulation of transcription and translation keeps the cell "in perfect balance", with repressors, activators, co-activators and inducers binding proteins or DNA/RNA to change activity. Right column pairs a tangled regulatory-network map (top) with a symphony-orchestra photograph (bottom) as the coordination analogy.
- Equations: none
- Quantitative: no

### p-42 — Positive and negative regulation
Two-panel schematic (Figure 11.3, From Molecular Biology, Second Edition, © 2018 R. A. Lister) contrasting positive control (activator binds upstream at the "Activator binding site", recruits RNA polymerase to the Promoter → transcription → RNA) with negative control (repressor over promoter/operator → red X, "No transcription"; removing it restores transcription). Margin sentence: only if RNA polymerase can bind the promoter can the gene be translated from DNA to mRNA.
- Equations: none
- Quantitative: no

### bio2 p-43 — Gene regulation in bacteria
Bacteria face rapidly changing environments, so they group genes into operons to coordinate production of equivalent amounts of gene products. Introduces the lac operon as "two independent regulatory elements" via a linear map of the lac operon DNA region.
- Equations: none
- Quantitative: no — but the map is the scaffold for the state table on p-48/p-49

### bio2 p-44 — Lactose not present – repressor inhibits transcription
With no lactose the lac operon is inactive: an "active repressor" dimer sits on operator O and physically excludes the polymerase, so the output is Off. The slide prints $G = ?,\; L = 0$ with "Output: Off"; gene order on the DNA is P, $P_{lac}$, O, z, y, a.
- Equations: state notation $G = ?,\; L = 0$ (G = glucose, L = lactose, from titles p-46/p-47)
- Quantitative: no — Output: Off (p-44)

### bio2 p-45 — Lactose present – Polymerase can bind to promoter and operon can be transcribed
Inducer (allolactose) binds the repressor, which can then no longer bind the operator, so RNA polymerase seats at the promoter, transcription runs along z → y → a, and the mRNA is translated into β-galactosidase and transacetylase. Because some repressor may remain bound the output is a gradient, printed "Low-High" — not a binary on/off.
- Equations: state notation $G = ?,\; L = 0$ (printed; contradicts title, see Gaps)
- Quantitative: no — Output: Low-High (p-45)

### bio2 p-46 — Low Glucose, lactose present
Low glucose means high cAMP; cAMP binds the CRP protein, and the CRP–cAMP complex seated at the CAP site just left of the promoter acts as an activator so RNA polymerase transcribes strongly. Output is High; the diagram shows CRP (green, capped by a green cAMP circle) plus RNA polymerase (gold) plus the mRNA transcript from the three z/y/a genes.
- Equations: state notation $G = 0,\; L = 0$ (printed; contradicts title, see Gaps)
- Quantitative: no — Output: High (p-46)

### bio2 p-47 — Both glucose and lactose present
Glucose is the preferred carbon source, so cAMP is low and CRP is inactive and detached; without the activator RNA polymerase binds the lac promoter only weakly, giving low but non-zero output, labelled "Low production of lactose-processing enzymes".
- Equations: state notation $G > 0,\; L > 0$ (G = glucose, L = lactose)
- Quantitative: no — Output: Low (p-47)

### bio2 p-48 — When will the lac operon be expressed?
Quiz table, maroon header (Lactose? | Glucose? | High expression?) and four data rows in the order Yes/Yes, No/Yes, Yes/No, No/No; the third column holds red "?" entries for the student to fill in from the preceding states.
- Equations: none
- Quantitative: yes — fill the "High expression?" column from the $G$/$L$ states of p-44 … p-47 (no equation, table lookup)

### bio2 p-49 — When will the lac operon be expressed?
Answer slide for the same table: Yes/Yes → No, No/Yes → No, Yes/No → Yes, No/No → No; the "Yes" entry and three "No" entries are red, one "No" black. Stated reason: glucose is the preferred carbon source, so with both present the lac operon is inactive. Right-hand logic diagram encodes lactose → repressor (▽) and glucose → cAMP (hexagon) on the operator block.
- Equations: none
- Quantitative: yes — the completed four-row truth table (p-49)

### bio2 p-50 — Gene regulation in eukaryotes
Regulation of protein production can occur at many stages: (1) under transcription, (2) after transcription, (3-5) during translation, (6) after translation. Page caption: introns are cut out and only exons remain, a process called splicing, not discussed in the lecture.
- Equations: none
- Quantitative: no

### bio2 p-51 — Initiation of transcription
Promoter architecture on a double-stranded DNA bar (5′/3′ antiparallel ends shown): regulatory protein binding site → transcription factor binding site → RNA polymerase II binding site → transcriptional region, with a specific transcription factor (red oval), general transcription factors (yellow/green cluster) and RNA polymerase II (orange blob) bound. It asks: "How does the RNA polymerase 'know' that a transcription factor is bound to the Enhancer?"
- Equations: none
- Quantitative: no

### bio2 p-52 — Genes can be co-regulated (in regulons)
Shows a transcription-factor gene being transcribed (wavy arrows) at a promoter, with its product acting at a second, downstream gene's promoter where RNA polymerase sits — the feedback geometry that lets one factor regulate several genes.
- Equations: none
- Quantitative: no

### bio2 p-53 — Genes can be co-regulated (in regulons)
Continues the same upper figure and adds the lower half: TF gene → mRNA → ribosome on a wavy mRNA strand → nascent polypeptide, i.e. the transcription factor is itself synthesised by transcription and translation before it acts on the target promoter.
- Equations: none
- Quantitative: no

### bio2 p-54 — Gene can be co-regulated (in regulons)
Adds the regulon: one lower DNA stretch carries three separate loci (ERC/Gene A, Gene B, Gene C), each with its own promoter and RNA polymerase, and three green arrows fan from the single transcription-factor product to all three promoters.
- Equations: none
- Quantitative: no

### p-55 — Genes can be co-regulated (in regulons)
Full regulon cascade: upper DNA bar (promoter, transcription factor gene, RNA polymerase) → nascent RNA spiral → mRNA → ribosome → transcription factor protein, whose three colour-matched arrows (green → Gene A, purple → Gene B, orange → Gene C) feed the three target cassettes on a lower DNA rod. Page caption: "A single environmental signal, such as drought stress, causes the synthesis of a transcription factor that acts on many genes." A "HOW LIFE WORKS" book cover by Philipp Ball is shown as recommended reading.
- Equations: none
- Quantitative: no

### p-56 — ML applied to gene regulation
Half-blank slide (an empty pale-blue panel on the left) beside a screenshot of "Advancing regulatory-variant-effect predictor with AlphaGenome", abstract opening "AlphaGenome represents a machine learning model that takes DNA sequence input and outputs predicted molecular properties at multiple resolutions". Two small horizontal bar charts below are titled "Chromatin" (blue) and "RNA (TOTAL)" (orange).
- Equations: none
- Quantitative: no — chart categories and tick values illegible

### p-57 — Epigenetics
Four mechanisms: (a) nucleosome with DNA wrapped around histones; (b) DNA methylation by DNA methylase on a condensed chromatin stack; (c) covalent histone modification with red marks on tails; and (d) acetylation chemistry — histone + Acetyl-CoA and NAD+ --HAT--> Acetylated Histone --HDAC--> Deacetylated Histone + NAD+ + Acetyl-CoA — plus (e) repositioning of histone tails exposing H3K27me3 (repressive) vs H3K4me3 (activating). Cited paper: "Comprehensive evaluation of smoking exposures and their interactions on DNA methylation".
- Equations: none (the HAT/HDAC scheme is a reaction arrow, not a numeric equation)
- Quantitative: no

### p-58 — DNA as information storage medium
Log–linear graph "Moore's Law vs. DNA" comparing storage density (bits per gram, log axis) against year for transcription per bp, reading DNA and writing DNA, all three as straight (exponential) rising lines. Claim: "Our ability to read and encode information in DNA is currently developing faster than advances in computing technologies." Callout "Question 4 — Quantifies the information content of DNA".
- Equations: none
- Quantitative: yes — read values off the log-scaled plot (bits per gram vs year) for the three series

### p-59 — DNA as information storage medium
Two figures: a blue filled area chart of world data production growing as a hockey stick on a log-scaled axis from the 1960s to the 2010s, and a grouped bar chart "Estimated Cost of Writing and Storing DNA (Global Market Size in $ Billions)". "DNA is not yet economically competitive as a storage medium, but might become so towards the end of the decade, especially for long term storage (decades)"; "It is slow to read and write, but very energy efficient, stable and represents a universal modality."
- Equations: none
- Quantitative: yes — order-of-magnitude reading of the log-scaled area chart and the $ billions scale of the market chart (exact ticks illegible)

### p-60 — Summary – Part II
Six takeaways: gene regulation is necessary because not every cell makes all encoded proteins; genes with related functions can be organised in operons; expression can be regulated by suppression or activation; transcription factors regulate expression and one TF can affect multiple genes; epigenetics = expression changes not caused by DNA sequence changes, notably DNA methylation and histone acetylation; DNA has great potential as a high information density data storage platform. Text only; footer page number 50.
- Equations: none
- Quantitative: no

### bio2 p-61 — 5 min break
Single centred line "5 min break"; otherwise empty. Timing card.
- Equations: none
- Quantitative: no

### bio2 p-62 — Why are genes clustered as operons?
Vevox poll (badge "360° Bio", Join at: vevox.app, ID: 167-485-738) with four options, each with an empty response track and 0% readout: (1) one gene encodes the transcription factor for another; (2) related functions, products needed together; (3) easier to transcribe several genes at once; (4) unrelated functions so no interference.
- Equations: none
- Quantitative: no — poll readouts only

### bio2 p-63 — Why are genes clustered as operons?
Results state of the same poll; each track shows a short dark-red fill and every readout prints the identical value 80.88%, again failing to discriminate. A grey "RESULTS SLIDE" banner covers the lower quarter of the slide.
- Equations: none
- Quantitative: no — 80.88% on all four options (p-63)

### bio2 p-64 — How to make genetic changes in a cell?
Mutations arise naturally at low frequency by incorrectly incorporating A, T, G or C during replication; mutogenic substances and UV radiation raise the rate; "Only in the last few decades we have developed methods to generate specific mutations at precise locations in a genome." Two small schematics show an "Original sequence" strip of ~15 coloured base blocks and a "New sequence" strip with reordered blocks and one dark/black block.
- Equations: none
- Quantitative: no

### bio2 p-65 — How to make genetic changes in a cell?
Recombinant DNA = insertion of new DNA and deletion of DNA. Requirements: know what to insert/remove (sequencing), be able to cut and paste DNA, get the DNA into cells and verify it is inside, ensure the DNA is replicated together with the rest of the genetic material. A photograph of a DNA-origami model (coloured folded tile sheet with white scaffold helices) illustrates the built construct.
- Equations: none
- Quantitative: no

### bio2 p-66 — Isolation of recombinant DNA
Process diagram: Bacterial DNA --Cut with Restriction enzymes--> fragments & recombinant DNA ("Restriction Enzymes"); a circular "Vector 1" carrying a "Gene of interest", OR "Vector 2"; joining them gives "Vector 1 + Vector 2" → "Genetically Engineered Enzyme"; two "Ligase" enzyme icons join "Plasmid Vector 1" and "Plasmid Vector 2"; a bottom row shows Ligase joining a yellow/black double-stranded segment carrying two "gene" boxes into a circular plasmid, annotated "In vitro (performed outside the cell, synthetically)". Caption notes restriction enzymes cut well-defined pieces for insertion into vectors such as plasmids with multiple cloning sites (MCS).
- Equations: none
- Quantitative: no

### bio2 p-67 — Cut & paste (Restriction – ligation)
Explains why in vitro cut-and-paste works: the chemistry of forming phosphodiester bonds to build intact DNA strands is the chemistry the cell uses in vivo for lagging-strand synthesis. Left figure shows polymerisation with NTP (yellow circles) added to nucleotide units (blue/grey) and a red process arrow at the new linkage; right figure is a replication fork with Helicase, Top strand (5′/3′ marks), Okazaki fragments, polymerase, and ligase joining the completed pieces. Caption: "DNA ligases link up fragments to form a connected DNA strand."
- Equations: none (reaction arrow, not a numeric equation)
- Quantitative: no

### bio2 p-68 — Cloning vector
Maps a vector ring (Pol I, lacI, tetR, BamHI, HindIII, ori, AmpR, plus a dashed "Restriction sites for insertion enzymes" segment) and shows a BamHI-cut site, the post-insertion "Transformation" map, a Petri-dish photograph and a blue/white screening table. Selection is by acquired antibiotic resistance; the plate photo is the visual evidence for Blue (intact lacZ) vs White (recombinant, disrupted lacZ) colonies. Caption: "most of the bacteria will not take up any DNA. Of those that do, only a small fraction will take up recombinant DNA."
- Equations: none
- Quantitative: yes — read the Blue/White screening table and the antibiotic-resistance selections (AmpR/tetR) for the four uptake cases

### bio2 p-69 — How do we get the DNA expressed in the cell?
Two routes: transformation with circular DNA (does not integrate; plasmid propagated independently of the chromosome) via Uptake by chemical transformation or electroporation, and transformation with linear DNA (integrates into the chromosome; "Low frequency"), propagated as an integral part of the chromosome. Both give Expression in the cell. Caption: cells are made "competent" by temperature shock (bacterial) or electroporation (eukaryotes).
- Equations: none
- Quantitative: no

### bio2 p-70 — CRISPR: Clustered Regularly Interspaced Short Palindromic Repeats
Left-to-right process diagram: CRISPR array (repeats + spacers) → pre-crRNA (Repeat/Spacer bar) → mature crRNA + tracrRNA → Cas9–crRNA complex → recognition of the PAM-adjacent target DNA → cut. Cas9 domains HNH, RuvC and catalytic residues D10, D14 are labelled; the target duplex is marked 5′→3′ with "ATG" in the middle, a red "DNA target site" and "Cas9 cuts here", the adjacent triplet labelled "PAM", and a "Displaced strand". Caption notes Cas10 could delete ANY DNA sequence at precise locations.
- Equations: none
- Quantitative: no

### bio2 p-71 — CRISPR/Cas technology
Bullets: CRISPR builds on a microbial defence system against viruses; it can insert/remove DNA exactly where wanted; it requires knowing the target DNA sequence; it creates a "site-directed" double-stranded hole where the new DNA can be inserted. The figure shows blue Cas9 as a horseshoe clamped on the green DNA with a green gRNA threaded through, labelled Cas9 / Nuclease / Other domain / gRNA / DNA / Cleavage, and a red "Off target" arrow.
- Equations: none
- Quantitative: no

### bio2 p-72 — CRISPR/Cas: The democratization of genetic engineering
The CRISPR/Cas system is used for gene editing (adding, deleting or changing specific gene sequences) and gene regulation in many species; delivering Cas9 protein plus guide RNAs lets a genome be cut relatively quickly at any desired location. A CRISPR-Cas download/application banner (Illustrations, Videos, Protocols, Teaching resources, Public talks, Media interviews; Agriculture, Medicine, Basic research, Biotechnology, Diagnostics, Ecology) sits beside portraits of Emmanuelle Charpentier and Jennifer A. Doudna, Nobel Prize in Chemistry 2020.
- Equations: none
- Quantitative: no

## Figures and tables
- p-41 — regulatory network map (upper right) + symphony-orchestra photograph (lower right) — axes: none — shape: dense mesh of coloured boxes/links; no legible node labels
- p-42 — two-panel schematic, positive vs negative regulation (Figure 11.3) — axes: none — shape: blue DNA helix, green Promoter box, Operator label, orange Activator blob, pink Repressor oval, red X over blocked transcription arrows, green RNA bar
- p-43 — linear map of the lac operon DNA region — axes: none — shape: horizontal ribbon of coloured blocks with a bracket over the operon; labels Promoter, Operator, lacI, CAP site, mRNA (transcription), RNA polymerase, Lac repressor, β-galactosidase, lac permease, Transacetylase Gene; annotation "lacI (i.e., lac R gene) — A repressor of lac operon"
- p-44/p-45 — lac operon states — axes: none — shape: salmon dimer straddling O with gold polymerase deflected by a curved arrow (p-44); vertical cascade inducer → repressor → polymerase → mRNA → β-galactosidase + Transacetylase, pink operator block, rightward "Transcription" arrow, blue mRNA bar, red lactose molecule (p-45); gene order P, P_lac, O, z, y, a
- p-46/p-47 — CRP states — axes: none — shape: green CRP dimer capped by a green cAMP circle, seated at the CAP site, gold polymerase, three downward arrows into the mRNA bar (p-46); in p-47 the green CRP and gold polymerase float free, the polymerase arrow stops short of the promoter, no mRNA, text "Low production of lactose-processing enzymes"
- p-48 / p-49 — lac operon truth table, 3 columns × 5 rows — axes: n/a — printed values: header Lactose? | Glucose? | High expression?; rows Yes/Yes, No/Yes, Yes/No, No/No; third column red "?" (p-48) then No, No, Yes, No (p-49)
- p-50 — six-panel eukaryote regulation strip, nucleus (purple, top ~55%) over cytoplasm (tan, bottom ~45%) — axes: none — shape: chromatin fibre → promoter/RNAP → RNA processing → nuclear pore → ribosome translation → folded protein; panel markers (1)–(6)
- p-51 — initiation complex on double-stranded DNA — axes: none — shape: 5′/3′ antiparallel bar, red specific TF (encircled by a hand-drawn red ellipse), yellow/green general TFs, orange RNA polymerase II, pink Promoter; labels Regulatory protein binding site, Transcription factor binding site, RNA polymerase II binding site, Transcriptional region
- p-52 / p-53 / p-54 / p-55 — regulon cascade, two DNA bars — axes: none — shape: TF gene → mRNA → ribosome → TF protein → three target promoters; p-54/p-55 add Gene A, Gene B, Gene C with three converging green arrows (colour-matched green/purple/orange)
- p-56 — AlphaGenome article screenshot with two horizontal bar charts — axes: category axes illegible — shape: unequal horizontal bars; titles "Chromatin" (blue) and "RNA (TOTAL)" (orange); left third of slide is an empty placeholder panel
- p-57 — six-panel epigenetics figure — axes: none — shape: nucleosome, methylation-marked chromatin stack, histone modification, HAT/HDAC cycle with Acetyl-CoA and NAD+, H3K27me3 vs H3K4me3 tail repositioning
- p-58 — Moore's Law vs DNA — axes: x = Year (1970, 1980, 1990, 2000, 2010, 2020), y = Stored bits per gram (log, ticks 1e+03, 1e+05, 1e+07, 1e+09) — shape: three straight rising lines on a log axis (exponential growth) — printed values: blue "Transcription per bp" ~1e+05 (1970) → ~1e+09 (2020); red "Reading DNA" ~1e+05 (mid-1980s) → ~1e+09 (2020); orange "Writing DNA" ~1e+05 (1990) → ~1e+08 (2020), flattest/rightmost
- p-59 — data-production area chart + market bar chart — axes: x = decades ~1960s–2010s; y = log scale (ticks illegible); second chart y = $ billions, x ≈ 8 categories (labels illegible) — shape: hockey-stick rise on log axis; bar chart dominated by one tall blue bar, a red bar about half its height, small yellow/orange bars either side
- p-64 — original vs new sequence strips — axes: none — shape: horizontal backbone with ~15 adjacent coloured base blocks, A/T/G/C labels above, reordered in the new strip with one dark block
- p-66 — recombinant DNA assembly flow diagram — axes: none — shape: Bacterial DNA → restriction cut (scissors) → Vector 1 or Vector 2 → Ligase → circular plasmid, marked "In vitro"; orange ligase discs, yellow/orange vector rings, teal "Gene of interest" arcs
- p-67 — polymerisation scheme and replication fork — axes: none — shape: NTP (yellow) added to blue/grey chain units with a red process arrow; fork with Helicase, Top strand, Okazaki fragments, polymerase, ligase joining the completed pieces, 5′/3′ marks
- p-68 — plasmid map + stacked vector maps + Petri dish photo + screening table — axes: none — shape: circular ring with red BamHI/HindIII insertion blocks, feature order lacI → M13 → BamHI → tetR → ori → AmpR → Pol I; "Transformation" map with red inserted segment; agar plate with a central pale halo; table printed with cells lacZ / ampR / tetR / None / Resistant / Blue / White colonies
- p-69 — circular vs linear transformation schematics — axes: none — shape: purple circle (plasmid) or purple line (linear DNA) taken up by a yellow cell, black "Expression" oval, right panel showing the purple segment inserted into the genome squiggle labelled "Low frequency"
- p-70 — CRISPR locus → crRNA → Cas9 → target DNA — axes: none — shape: left-to-right chain; hairpin CRISPR RNA, pre-crRNA Repeat/Spacer bar, Cas9 with HNH/RuvC/D10/D14, target duplex 5′→3′ with ATG, PAM, red cut marks, displaced strand
- p-71 — Cas9 cutting the double helix — axes: none — shape: blue C-shaped Cas9 on green DNA with green gRNA threaded through, red cleavage mark to the right, red "Off target" arrow

## Numbers worth quoting
- 0% on all four options — pre-answer poll state, DNA compaction question (p-39)
- 68.68% on all four options — post-answer poll state, DNA compaction question (p-40)
- $G = ?,\; L = 0$, Output: Off — lactose absent, repressor blocks (p-44)
- $G = ?,\; L = 0$, Output: Low-High — lactose present (state notation as printed) (p-45)
- $G = 0,\; L = 0$, Output: High — low glucose, lactose present (state notation as printed) (p-46)
- $G > 0,\; L > 0$, Output: Low — both glucose and lactose present (p-47)
- Yes/Yes → No, No/Yes → No, Yes/No → Yes, No/No → No — completed lac operon truth table (p-49)
- 80.88% on all four options — post-answer poll state, operon clustering question (p-63)
- 1e+03, 1e+05, 1e+07, 1e+09 — log-scale ticks, stored bits per gram (p-58)
- 1970, 1980, 1990, 2000, 2010, 2020 — year axis of the DNA-vs-Moore's-Law plot (p-58)
- ~1e+09 bits per gram by 2020 for reading/transcription per bp; ~1e+08 for writing DNA (p-58)
- Nobel Prize in Chemistry 2020 — Charpentier and Doudna (p-72)
- Footer page number 50 on Summary – Part II (p-60)

## Gaps
- No exercise sheet in this slice; the only student-facing exercises are the two Vevox polls (p-39/40, p-62/63) and the lac operon truth table (p-48, answered p-49).
- p-45 prints $G = ?,\; L = 0$ although the title says "Lactose present" (likely $L = 1$ or $L > 0$); p-46 prints $G = 0,\; L = 0$ although the title says "lactose present" (same likely error). Use the titles and the p-47 notation as the intended truth table.
- p-45 caption repeats "operon operon" ("the lac operon operon").
- Illegible fine print: p-41 network node labels; p-49 label under the cAMP logic block (2–4 char abbreviation); p-56 article charts (categories, tick values) and the empty left panel; p-58/59 fine-print sources and figure credits; p-64 base letters; p-66 "HMH gene" and "Genetically Engineered Enzyme"; p-67 micro-labels; p-70 Cas operon gene names and the far-right circle interior; p-72 link-panel items.
- p-68 screening table is transcribed inconsistently (row cells misaligned); only the cell vocabulary (lacZ, ampR, tetR, None, Resistant, Blue, White colonies) is reliable.
- p-57 methylase/HAT/HDAC legend entries and the small methylation-state legend are illegible; mark names H3K27me3 and H3K4me3 are legible.
