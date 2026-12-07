# reading-frames-orfs — verification

All file paths below are relative to /Users/ayushman/02-Resources/Bioengineering/Content/

## Errors

**1. examples-reading-frames-orfs.json — id bio2-e-reading-frames-orfs-3 — commonMistakes[1]**
"a 60-residue ORF has 59 internal codons and **63 nucleotides**, not 60" is wrong. 60 residues = 60 codons = **180 nt** of coding sequence, or **183 nt** including the stop codon. 63 is neither the nucleotide count nor the codon count (it would be 21 codons). The point of the bullet (exponent n−1, 59 internal codons) is right; the number is not.

**2. theory-reading-frames-orfs.json (table "Protein length / ORF length") vs formulas-reading-frames-orfs.json — id bio2-f-reading-frames-orfs-orf-length-and-frames — two incompatible meanings of "ORF length"**
Theory table: 30 aa → 90 nt, 300 aa → 900 nt (stop excluded, the exercise sheet's convention). Formula card 2: L_ORF = 3(n+1), described as "from the start codon through the stop codon, inclusive", with the note "93 nt gives 30 aa" → 30 aa = 93 nt, 300 aa = 903 nt. Every worked example and practice question uses the inclusive convention (25 aa → 78 nt; 28 aa → 87 nt). Correct statement to use everywhere: a 30-aa ORF is 30 codons = 90 nt of coding sequence, **29** internal codons, **93 nt** including the stop; a 300-aa ORF is 300 codons = 900 nt, **299** internal codons, **903 nt** including the stop. (Formula card 1's commonMistakes phrase "a 90-nt ORF is 30 codons of protein plus the stop" is likewise self-contradictory: 90 nt is exactly 30 codons.)
Also note: theory's "90 nt" and "900 nt" numbers themselves reproduce the sheet's Question 2a framing; they are not what the sheet prints as an ORF length.

**3. theory-reading-frames-orfs.json (p: "A 300-residue ORF is impossible by chance, so every long ORF you find is a real gene"; note "The one-line version": "a long ORF you find in a genome is real") + formulas card bio2-f-...-orf-probability (answer: "every long ORF found in a genome is real") + practice bio2-q-reading-frames-orfs-4 (b: "those three are real protein-coding genes")**
Overclaim, and it contradicts the same files: theory states "An ORF is a *candidate* gene, not a gene", and practice 4(d) asks the student to explain that an ORF says nothing about transcription/translation and needs further evidence (the sheet says only "Some ORFs are real protein-coding genes; others occur simply by chance"). Correct statement: a long ORF is unlikely to be a chance artefact (E(300 aa) = 3.4 × 10⁻³ in a 4 Mbp genome), so length is strong evidence, but gene status still needs expression/translation evidence (RNA-seq, RBS/promoter, mass spec).

**4. practice-reading-frames-orfs.json — id bio2-q-reading-frames-orfs-2 — solutionSteps[3]**
"the per-position probability falls by a factor of about 37" between 45 aa and 120 aa. Exact factor = (61/64)^(45−119) = (61/64)^−74 = **34.9 (about 35)**. The 37 comes only from dividing the rounded values 8.86 × 10⁻⁵ ÷ 2.42 × 10⁻⁶ = 36.6. Should read "about 35".

**5. formulas-reading-frames-orfs.json — ids bio2-f-reading-frames-orfs-orf-probability and -orf-length-and-frames — unit fields**
Unit "molecules" is wrong for every count: n (protein length) → amino acids (aa); L_ORF → nucleotides (nt); "3" (codon length) → nucleotides per codon; L_genome → base pairs (bp). L_ORF is described as "Nucleotides … inclusive" yet carries unit "molecules". Also, formula card 1's summary says the probability applies to "a codon position" while E = 2·L_genome·P counts **base-pair** positions (all three frames); practice 3's question repeats "a given codon position". Should be "a given base-pair position (any of the three frames)".

**6. theory-reading-frames-orfs.json — table caption (frames of the mRNA, p-34)**
"frames 2 and 3 are the same 21 bases shifted by one and two bases" but each row lists 6 codons = **18 bases**. Using all 21 shifted bases, frame 2 would continue GGA (bases 20–22) and frame 3 GAA (bases 21–23). The codon rows themselves are correct.

**7. theory-reading-frames-orfs.json — figure caption**
Caption states "a red ATG and an underline mark the ORF", but the inline SVG contains no red element and no underline (only three dashed coloured lines, two blue lines and a pink "← reverse" label). The caption is correct about the slide (p-35 notes: "the lower line's leading ATG printed in red; a horizontal underline marks the open reading frame") but not about the figure shown on the page.

**8. theory-reading-frames-orfs.json — closing "Carry forward" paragraph**
"the 'search a sequence for a pattern in the right frame' skill returns in … Question 4's information budget" is unsupported: ex2 p-3 to p-5 show Question 4 is an information-content calculation (bytes for genome/transcriptome/proteome/metabolome, ribosome counts) with no frame or ORF searching. (The CRISPR/PAM part of the same sentence cannot be checked — see Not verifiable.)

**9. examples-reading-frames-orfs.json — id bio2-e-reading-frames-orfs-3 — verification[1]**
"reproduces the published exercise-sheet values P(30) = 1.8 x 10^-4 and E = 1.5 x 10^3" — ex2 p-2 prints only the setup (1/64, 1−3/64, 3/64, 90 nt = 30 aa, 300 aa, 4 Mbp, factor 2), no numeric answers. These are this module's own computed values (which are correct); the attribution to a "published" sheet value is not supported by the notes.

## Checks passed

Re-derived independently (log route and exact codon walks):

- Probability model: (1/64)(3/64) = 7.324 × 10⁻⁴; ln(61/64) = −0.048009; (61/64)^29 = 0.24851; P(30 aa) = 1.82 × 10⁻⁴ (= 1 in 5 495); E(30) in 4 Mbp = 8 × 10⁶ × 1.82 × 10⁻⁴ = 1.46 × 10³. (61/64)^299 = 5.832 × 10⁻⁷; P(300 aa) = 4.27 × 10⁻¹⁰ (= 1 in 2.34 × 10⁹); E(300) = 3.4 × 10⁻³. Theory table (1.8 × 10⁻⁴, 4.3 × 10⁻¹⁰, ≈1.5 × 10³, ≈3 × 10⁻³) agrees.
- 108-nt sheet sequence (37+40+31): ATGs at 5 and 33 only (re-scanned). From 5: 31 codons then TAG at 98 → n = 93/3 = 31, L = 96 nt (bases 5–100). From 33: ATG TCG TTT CTC CGG GTT CAT then TAA at 54 → n = 21/3 = 7. Formula card 2 and theory "Worked example" details block both correct.
- Example 1 (180 bp): 180 = 3×60+0, 179 = 3×59+2, 178 = 3×59+1; 178 codons/strand, 356 over six frames; n = 75/3 = 25; L = 3×26 = 78 nt, ends at 177 ≤ 180 (78/180 = 43 %); reverse n = 84/3 = 28.
- Example 2 (102 nt): line lengths 36+36+30; ATGs at 1, 50, 61, 88; TAG at 76 → n = 25, L = 78 nt (1–78); TGA at 71 → n = 7 (from 50, frame 2); n = 5 (from 61, frame 1); from 88 five complete codons, no stop; TGA at 71–73 out of frame (71−1 = 70); 78 nt = 26 of 34 codons; ATG AAA CCC GGG TTT AGC = Met-Lys-Pro-Gly-Phe-Ser.
- Example 3 (3 Mbp): (61/64)^59 = 5.886 × 10⁻²; P(60) = 4.31 × 10⁻⁵ (1 in 23 200); E(60) = 259 ≈ 2.6 × 10²; n_min = 1 + ln(2.2756 × 10⁻⁴)/(−0.048009) = 175.72, E(175) = 1.035, E(176) = 0.987 → 176 aa; P(150) = 5.73 × 10⁻⁷, E = 3.44; P(176) = 1.644 × 10⁻⁷; 176 × 110 Da ≈ 19.4 kDa.
- Practice 1 (225 nt): 225 = 3×75+0, 224 = 3×74+2, 223 = 3×74+1; n = 84/3 = 28; L = 87 nt (35–121); frame = (35−1) mod 3 + 1 = 2.
- Practice 2 (2.5 Mbp): (61/64)^44 = 0.12094, P(45) = 8.86 × 10⁻⁵ (1 in 11 290), E = 443; (61/64)^119 = 3.302 × 10⁻³, P(120) = 2.42 × 10⁻⁶, E = 12.1; threshold 172 aa (E(171) = 1.045, E(172) = 0.997).
- Practice 3 (5 Mbp): E(n) = 7324 × (61/64)^(n−1); n_min = 186.36, E(186) = 1.017, E(187) = 0.970 → 187 aa, L = 564 nt; (61/64)^89 = 1.394 × 10⁻²; P(90) = 1.021 × 10⁻⁵; L_genome = 1/(2P) = 4.90 × 10⁴ bp (≈49 kb); E(90) = 102.
- Practice 4 (3.5 Mbp): 7.0 × 10⁶ positions; E(45) = 620, E(120) = 16.9, E(240) = 0.0533; ratios 512/620 = 0.83, 11/17 = 0.65, 3/0.0533 = 56; mean stop-free run 64/3 = 21.3 codons; threshold 179 aa (E(178) = 1.045, E(179) = 0.996).
- Theory p-34 frame table against the transcribed slide head: frame 1 = AUG CGC AAC AAA UCC AAA UGG; frame 2 = UGC GCA ACA AAU CCA AAU; frame 3 = GCG CAA CAA AUC CAA AUG; the ATG at bases 18–20 is a frame-3 codon only. Stop annotations: one in frame 1 near the right end, one each in frames 2 and 3 further left — as the p-34 notes state.
- Source support: 3 frames/strand and 6 for dsDNA (p-34, p-35); the ORF definition quote is verbatim from ex2 p-2; the Question 2 call-out text is verbatim from p-34; quiz links BIO2-02…BIO2-05 and BIO2.06 match ex2 p-2/p-3; figure caption colours, chevrons, red ATG and underline all present in the p-35 notes; 29 internal codons and "90 nt = 30 aa" match ex2 p-2; "[Ignore introns throughout]" and "Ignore edge effects" match the sheet; GTG/TTG alternative bacterial starts and unequal stop usage are correct biology.

## Not verifiable

- Exact positions of the red "Stop" marks in frames 2 and 3 on p-34 (notes: "only partly legible"); only their relative placement is checkable, and it matches.
- Length and tail of the p-34 mRNA, and the slide's full frame-2/frame-3 codon lists (notes: tail not legible) — the theory's 6-codon rows are my own derivation from the legible head.
- The CRISPR/PAM cross-reference in the theory's closing paragraph: no CRISPR pages exist in s-06, s-16 or s-17.
- Whether P(30) = 1.8 × 10⁻⁴ etc. match the official DTU quiz answer key (BIO2-02…05): no answer key in the notes; the sheet prints only the setup.
- Quiz item numbers BIO2-02…BIO2.06 and the 108-nt sequence are confirmed only as printed links/text, not their correctness as quiz content.
