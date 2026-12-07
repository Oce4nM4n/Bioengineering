## ex2 p-3 — Question 3 — The size of sequence space (page also carries the heading "Question 4 — The information content of a cell")

Page opens mid-Question 2 (no "Question 2" heading is printed on this page), then two blue bold section headings appear: "Question 3 — The size of sequence space" and "Question 4 — The information content of a cell".

Continuation of Question 2 (body text at top of page):

"The sequence below contains one or more ORFs. If the longest one were translated, how many amino acids long would the resulting protein be?"

DNA sequence printed in three monospaced lines (left-aligned, monospace, black):

```
TTGTATGAGTGTGTCTACCGCAAGAGGTCCTGATGTC
GTTTCTCCGGGTTCATTAACGGAGTTTGAGGGTTCCAAAT
CTCGTCACAGTGAAAGTAAGTAGGTACTTTA
```

"Hint: find each ATG, then read forward in steps of three from there until you hit TAA, TAG or TGA. Count the amino acids, not the nucleotides, and remember the stop codon is not translated."

Link (blue italic): "→ Quiz question BIO2.06"

Heading (blue, bold): "Question 3 — The size of sequence space"

Sub-heading "3a) A genetic code with only two bases" (blue, bold):
"Imagine an alternative genetic code that uses only 2 distinct bases instead of 4, and still has to encode the 20 amino acids. How many bases long would a codon have to be?"
Link: "→ Quiz question BIO2.07"

Sub-heading "3b) Counting sequences" (blue, bold):
"How many distinct amino acid sequences of length 4 are there?"
Link: "→ Quiz question BIO2.08"

Sub-heading "3c) Put them in order" (blue, bold):
"Order the following four quantities from smallest to largest:"
- the number of distinct amino acid sequences of length 2
- the number of distinct DNA sequences of length 3
- the number of distinct amino acid sequences of length 4
- the number of distinct DNA sequences of length 5

Link: "→ Quiz question BIO2.09"

Heading (blue, bold): "Question 4 — The information content of a cell"

"How much information would you need in order to describe a living cell? Part of it sits in the DNA — but how much sits in everything else? In this question you estimate both, for E. coli, and compare them."

"All the calculations are rough. The point is to get the orders of magnitude right, and along the way to pick up some useful numbers about how genome, transcriptome, proteome and metabolome relate to each other."

Bold sub-heading "How to count information:" followed by two bullets:
- "A nucleotide has 4 possible values, so it needs 2 bits. An amino acid has 20 possible values, so it needs 5 bits ($2^5 = 32 \geq 20$)."
- "To describe a molecule that is present in several copies you also need to encode the copy number. A copy number of up to $N$ needs $\log_2 N$ bits, rounded up."

Equations as printed: $2^5 = 32 \geq 20$; $\log_2 N$ bits (rounded up).

No figures, graphs, tables, diagrams or photographs on this page — text and one monospaced sequence block only. What the text layer alone loses: nothing structural here beyond the monospaced three-line DNA block (its line breaks and single-spacing are part of the question, since the ORF must be read across the line joins); the coloured link styling ("→ Quiz question BIO2.0x") distinguishes quiz pointers from body text.

## ex2 p-4 — Question 4 (continued) — The information content of a cell: 4a) The E. coli genome, 4b) A human cell, 4c) The transcriptome, 4d) The proteome

No page-level title is printed on this page; it continues Question 4. It opens with the last bullet of the previous page's list:
- "8 bits = 1 byte."

Sub-heading "4a) The E. coli genome" (blue, bold):
"The E. coli genome is 4.6 million base pairs."
- "How many bytes of information does it hold?"
- "Assume the DNA fills the whole cell, with a volume of 1 µm³. What is the data density, in gigabytes per cubic metre?"

Link: "→ Quiz question BIO2-10 and BIO2-11"

Plain paragraph (no heading): "Discuss: look up the capacity and physical size of a modern SSD and compare its data density with the value you just calculated. Keep in mind that almost all of the SSD is dedicated to storing data, whereas DNA is only about 0.5% of the weight of an E. coli cell."

Sub-heading "4b) A human cell" (blue, bold):
"A human cell contains 6.3 billion base pairs."
- "How many gigabytes is that?"
- "If that DNA were spread through the whole cell as sphere of 50 µm diameter, what would the data density be? And by what factor does the density increase if the DNA is instead packed into the nucleus (a sphere of 10 µm diameter)?"

Link: "→ Quiz question BIO2-12 and BIO2-13"

Sub-heading "4c) The transcriptome" (blue, bold):
"Now back to E. coli, and to all the RNA molecules present at one moment. In a landmark study (Taniguchi et al, Science 2010) about 1800 mRNA transcripts were found in a single cell at any one time. The highest copy number of any single transcript was about 3, and the average length of a transcript is 1000 nucleotides."

"How many bytes are needed to describe the transcriptome?"

"Hint: for each transcript you need 2 bits per nucleotide for the sequence, plus a couple of bits for the copy number. Because the copy numbers are so low, you can assume that essentially all 1800 transcripts are different from one another."

Link: "→ Quiz question BIO2-14"

Sub-heading "4d) The proteome" (blue, bold):
"E. coli has about 4400 protein-coding genes, but at any one time during growth about 2300 different proteins are expressed (Soufi et al., Frontiers in Microbiology 2015). The highest copy number of a single protein is 300 000, the total number of protein molecules is about 3 million per cell, and the average protein is 300 amino acids long."

- "How many bytes are needed to describe the proteome? (You need 5 bits per amino acid, plus enough bits to encode a copy number of up to 300 000)"
- "A fast-growing E. coli divides in about 24 minutes, and a ribosome adds about 15 amino acids per second. How many ribosomes does the cell need?"

Link: "→ Quiz question BIO2-15 and BIO2-16"

Numbers printed on this page, in order: 8 bits = 1 byte; 4.6 million base pairs; 1 µm³; 0.5% of the weight of an E. coli cell; 6.3 billion base pairs; 50 µm diameter; 10 µm diameter; about 1800 mRNA transcripts; highest copy number about 3; average transcript length 1000 nucleotides; 2 bits per nucleotide; 4400 protein-coding genes; 2300 proteins expressed; 300 000 highest copy number; about 3 million protein molecules per cell; 300 amino acids; 5 bits per amino acid; 24 minutes; 15 amino acids per second.

No figures, graphs, tables or diagrams on this page — text only, with the quantitative statements embedded in prose and bullet points. What the text layer alone loses: the two linked "Discuss:" prompts (rendered as ordinary paragraphs, but they are the discussion points attached to 4a and to the protein/ribosome question) and the ordering cue that the "Discuss" paragraph belongs to 4a (its position directly under the 4a bullets, before the 4b heading).

## ex2 p-5 — Question 4 (continued) — 4e) The metabolome, 4f) Adding it up, 4g) And in a human cell?; Appendix: RNA codon table

No page-level title at the top; the page continues Question 4 with a "Discuss" paragraph, then three sub-headings, then a bold appendix heading.

Plain paragraph (continuing 4d): "Discuss: that is far more ribosomes than the roughly 1800 mRNA transcripts present at any one time. How is that possible?"

Sub-heading "4e) The metabolome" (blue, bold):
"A cell also contains small molecules — sugars, ions, nucleotides, ATP and so on. The abundance of the 100 most common small species in E. coli have been measured (Bennett et al., Nature Chemical Biology 2009). They range from more than 10⁶ molecules per cell down to about 100 per cell."

- "What concentrations do these two extremes correspond to? (The cell volume is 1 µm³ = 10⁻¹⁵ L.)"
- "How many bytes are needed to describe the metabolome? Assume you only need to identify which of the top 100 species it is, plus its copy number."

Link: "→ Quiz question BIO2-17 and BIO2-18"

Sub-heading "4f) Adding it up" (blue, bold):
"Discuss: is more information encoded in the E. coli DNA, or in the rest of the cell? What else would you have to include to capture the full information content of a cell?"

Sub-heading "4g) And in a human cell?" (blue, bold):
"Discuss: how would this estimate change for a eukaryotic cell, for example a human one?"

Then a horizontal rule, then bold heading "Appendix: RNA codon table".

FIGURE — RNA/genetic code table (a colour graphic, centred on the page below the appendix heading):
- A magenta/purple rounded-rectangle banner with white bold capitals: "GENETIC CODE TABLE".
- Below it, a square grid with a light-blue header band. Above the grid, centred: "SECOND LETTER" (black capitals), with four column-block headers beneath it — U, C, A, G — each centred over a pair of columns (so 8 codon columns in total, in blocks U | C | A | G).
- Down the left margin, rotated 90°: "FIRST LETTER" (black capitals), with block labels U, C, A, G beside the four row-pairs (8 codon rows in total).
- Down the right margin, rotated 90°: "THIRD LETTER" (black capitals), with the letters A, G, C, U listed beside each row of the grid (repeating down the eight rows).
- The top-left corner of the grid is a key cell reading "U A" (row's first letter U, column's third letter A); the far top-right corner carries the matching key for the last column/row.
- Each grid cell contains an mRNA codon set in a coloured bold face followed by the amino-acid name in black in parentheses-free style, e.g. "UUU Phe", "UAG Stop". The base letters of each codon are colour-coded by base; "Stop" is written in the stop-codon cells; the AUG/Met cell(s) carry a filled pale-yellow-green highlight box (start-codon emphasis).
- Cell content legible as the standard RNA code (codon → amino acid), grouped by first-letter row-block:
  - U block: UUU Phe, UUC Phe, UUA Leu, UUG Leu | UCU Ser, UCC Ser, UCA Ser, UCG Ser | UAU Tyr, UAC Tyr, UAA Stop, UAG Stop | UGU Cys, UGC Cys, UGA Stop, UGG Trp
  - C block: CUU Leu, CUC Leu, CUA Leu, CUG Leu | CCU Pro, CCC Pro, CCA Pro, CCG Pro | CAU His, CAC His, CAA Gln, CAG Gln | CGU Arg, CGC Arg, CGA Arg, CGG Arg
  - A block: AUU Ile, AUC Ile, AUA Ile, AUG Met | ACU Thr, ACC Thr, ACA Thr, ACG Thr | AAU Asn, AAC Asn, AAA Lys, AAG Lys | AGU Ser, AGC Ser, AGA Arg, AGG Arg
  - G block: GUU Val, GUC Val, GUA Val, GUG Val | GCU Ala, GCC Ala, GCA Ala, GCG Ala | GAU Asp, GAC Asp, GAA Glu, GAG Glu | GGU Gly, GGC Gly, GGA Gly, GGG Gly
  (Cell-by-cell codon→amino-acid pairings are as read; the exact left-to-right order of the eight columns inside a block, and the exact row-by-row order of the third-letter column, could not be resolved at this render's resolution.)
- Scale/size: the table graphic occupies roughly the middle third of the page width and about a quarter of the page height, with generous white margins around it.

Numbers printed on this page: roughly 1800 mRNA transcripts; 100 most common small species; more than 10⁶ molecules per cell; about 100 per cell; 1 µm³ = 10⁻¹⁵ L; top 100 species.

Equations/units as printed: $10^{6}$ molecules per cell; $1\ \mu\mathrm{m}^3 = 10^{-15}\ \mathrm{L}$.

What the text layer alone loses: the code table is an image, so the colour coding (bases coloured by identity, the purple banner, the blue header band, the highlighted AUG/Met start-codon cell), the three-way header geometry (first letter down the left, second letter across the top, third letter down the right), and the "Stop" labels are all lost in plain text. The page's overall argument, carried visually by the heading order, is: genome → human cell → transcriptome → proteome → metabolome → "which holds more information, DNA or the rest of the cell?" → how the estimate changes for a eukaryotic cell, with the codon table supplied as a lookup appendix.
