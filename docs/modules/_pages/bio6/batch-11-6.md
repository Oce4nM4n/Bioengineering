## p-061 — How does this help with biology?

Single figure: a complete genetic-code (codon) table, drawn as a 4 × 4 grid of cells. No other body text on the slide.

**Table layout and axes**
- Column axis (top): the label **"Second nucleotide"** centred above the grid, with four column headers left→right: **U, C, A, G**.
- Row axis (left): the label **"First nucleotide"** written vertically, with four row headers top→bottom: **U, C, A, G**.
- Third-nucleotide axis (right): the label **"Third nucleotide"** written vertically, with the letters **U, C, A, G** repeated down the right edge of each row — one per codon line — so that within every cell the four codons are ordered by third base U, C, A, G from top to bottom.
- Each cell contains four codons stacked as a vertical list (four lines), printed in black monospace-ish text. Amino-acid names appear in a coloured filled circle to the right of the codon(s) they encode; some cells carry two circles (two different amino acids / a stop).
- All codons listed are in RNA letters (U, not T).

**Cell contents, row by row (first nucleotide × second nucleotide)**

First = U:
- (U, U): `UUU`, `UUC` → circle **Phe** (tan/orange); `UUA`, `UUG` → circle **Leu** (tan/orange).
- (U, C): `UCU`, `UCC`, `UCA`, `UCG` → one circle **Ser** (tan/orange) beside the upper codon lines.
- (U, A): `UAU`, `UAC` → circle **Tyr** (blue); `UAA`, `UAG` → bold **red "STOP"** text (not in a circle). A short red horizontal rule separates the Tyr codons from the two STOP codons.
- (U, G): `UGU`, `UGC` → circle **Cys** (grey); `UGA` → bold **red "STOP"**; `UGG` → circle **Trp** (purple). A short red rule separates the stop codon from `UGG`.

First = C:
- (C, U): `CUU`, `CUC`, `CUA`, `CUG` → one circle **Leu** (tan/orange) placed beside the middle of the list.
- (C, C): `CCU`, `CCC`, `CCA`, `CCG` → one circle **Pro** (light blue).
- (C, A): `CAU`, `CAC` → circle **His** (yellow-green); `CAA`, `CAG` → circle **Gln** (tan).
- (C, G): `CGU`, `CGC`, `CGA`, `CGG` → one circle **Arg** (red).

First = A:
- (A, U): `AUU`, `AUC`, `AUA` → circle **Ile** (green); `AUG` printed in **blue** (distinct from the black codons) → circle **Met** (blue).
- (A, C): `ACU`, `ACC`, `ACA`, `ACG` → one circle **Thr** (pink/magenta).
- (A, A): `AAU`, `AAC` → circle **Asn** (orange); `AAA`, `AAG` → circle **Lys** (tan/grey).
- (A, G): `AGU`, `AGC` → circle **Ser** (orange); `AGA`, `AGG` → circle **Arg** (red).

First = G:
- (G, U): `GUU`, `GUC`, `GUA`, `GUG` → one circle **Val** (blue).
- (G, C): `GCU`, `GCC`, `GCA`, `GCG` → one circle **Ala** (green).
- (G, A): `GAU`, `GAC` → circle **Asp** (orange); `GAA`, `GAG` → circle **Glu** (blue).
- (G, G): `GGU`, `GGC`, `GGA`, `GGG` → one circle **Gly** (orange).

**What the text layer alone loses**
- The three-axis structure (first / second / third nucleotide) is spatial: the reader must know that each cell is one (first, second) pair and that the vertical order inside a cell is the third base.
- The colour coding of the amino-acid circles (blue Tyr, grey Cys, purple Trp, red Arg, green Ile/Ala, blue Met/Val/Glu, orange Asn/Asp/Gly/Ser, yellow-green His, pink Thr, tan Leu/Ser/Gln/Pro/Lys) and the red "STOP" emphasis are the only visual distinction between the three stop codons and everything else.
- `AUG` is the only codon printed in blue, marking it visually apart from the other Methionine/start context in that cell.

## p-062 — AlphaFold predicted structures for ~200 million proteins

Title only. The slide body area is **entirely blank** in this render — no figure, table, screenshot, bullet, or caption is visible below the heading. The only meaningful text is the title itself, i.e. the claim that AlphaFold produced predicted structures for on the order of 200 million proteins (the tilde is printed as "~").

## p-063 — You can access the structures on uniprot or the AlphaFold Protein Structure Database

Single figure: a screenshot of an **AlphaFold Protein Structure Database** entry page (embedded as a raster image, small and low resolution), centred on a white slide.

**Left-hand light-grey info panel (top to bottom, as legible)**
- Heading **"3D viewer"** with a small circular "i" info icon beside it.
- Sub-heading **"Model Confidence:"** followed by a four-item colour legend:
  - **Very high (pLDDT > 90)** — dark blue swatch
  - **Confident (70 < pLDDT ≤ 90)** — cyan / light blue swatch
  - **Low (50 < pLDDT ≤ 70)** — yellow swatch
  - **Very low (pLDDT < 50)** — orange swatch
- Sub-heading **"Caveat:"** (printed in a red/orange colour), followed by the paragraph: *"AlphaFold predictions are made confidence scores (pLDDT and PAE) where high confidence indicates high confidence of the correct fold for the protein and relative position of its subunits in a complex."* (wording as printed, grammatical slips included).
- Sub-heading **"Datasets:"**
- Links listed below: **"Videos"**, **"Predicted aligned error"**, **"Sequence Features (UniProt format)"** (the last two rendered as blue hyperlinks).

**Main (white) panel**
- A thin toolbar strip across the top of the viewport with a left search field and a row of dropdown menus (labels legible in part): **Assembly**, **Model**, **Chain(s)**, **AlphaFold**, **PAE**, and a **Mol\*** viewer menu.
- **3D structure rendering** (centre of the viewport): a cartoon/ribbon model of a single chain, drawn mostly in **dark blue** flat arrow-shaped beta-strands (beta-sheets) with **light cyan** segments forming loops/helix-like connections, arranged as a compact globular beta-rich fold. No ligand, chain colour legend or residue labels are shown on the model itself.
- **Confidence colour key** at the lower-left of the 3D viewport: a short vertical gradient bar running green → yellow → orange → red, labelled **"High"** at the top and **"Low"** at the bottom, next to a small three-axis orientation triad (red / green / blue arrows) marking the X, Y, Z directions of the viewer.
- **Control column** on the right edge of the viewport: stacked zoom **+** and **−** buttons and a reset/home button.

**Predicted Aligned Error matrix (below the 3D viewport)**
- A square matrix heat map rendered in shades of green: a **dark green band along the main diagonal** (the diagonal/self-alignment cells) with paler green off-diagonal, i.e. the block structure of a single-domain chain with lower confidence between distant residues.
- **Y-axis (left, vertical label): "Target residue"**, with numeric tick labels running 1 → N.
- **X-axis (below, horizontal label): "Expected position-wise (Aligned) error"**, with numeric tick labels running 1 → N.
- A narrow **green gradient legend bar** sits to the left of the matrix (and a matching one to the right), with **"High"** at the top and **"Low"** at the bottom.
- The individual axis tick numbers and the residue range N are not legible at this render resolution (the image is heavily downscaled); only the axis captions, the unit-less integer indexing and the colour ordering are readable.

**What the text layer alone loses**
- The two-part nature of the entry: a **structure viewer with a pLDDT colour key** above, and a **PAE heat map** below, both driven by the same prediction.
- The dark-green-diagonal / pale-off-diagonal PAE pattern, which is the visual evidence that the chain folds as one coherent domain.
- The pLDDT-to-colour mapping (dark blue = very high, orange = very low), which is how a reader judges whether the ribbon model is trustworthy at a given residue.
- The viewer chrome (assembly/model/chain dropdowns, zoom buttons, axis triad, Mol\* viewer), i.e. that this is an interactive entry rather than a static picture.

## p-064 — Protein structure prediction was historically challenging primarily because:

**Vevox poll slide.** Top banner: "Join at: vevox.app", "ID: 118-309-615", and a dark red button reading **"Question slide"** (plus a "###" participant/response counter field at the top left, rendered as literal hashes). Each option is followed by an empty rounded-rectangle response field with a thin red left edge, and **0%** is printed at the far right of every option — i.e. no votes have been cast yet.

- **A)** Experimental structures were not high enough resolution — 0%
- **B)** Folding is governed by complex non-local atomic interactions that create a vast conformational search space — 0%
- **C)** Proteins constantly change structure in solution — 0%
- **D)** Amino acid sequences do not contain sufficient information to determine structure — 0%

No figure, diagram, equation, table or explanatory text is present; this slide is text-only apart from the response boxes and the poll chrome.

## p-065 — Protein structure prediction was historically challenging primarily because:

**Vevox results slide** — identical title, banner ("Join at: vevox.app", "ID: 118-309-615") and option list to p-064, but the top-right button now reads **"Results slide"**.

Changes relative to the question slide: each of the four answer fields now carries a **solid dark-red vertical bar at its left edge** (the bar's length encodes the vote share), and the percentage at the right of every option is printed as the literal string **"###%"** — the underlying numbers did not render in this export, so **no vote percentages are readable**. All four options show the same unreadable "###%", so no option can be identified as the audience's choice from this render.

- **A)** Experimental structures were not high enough resolution — ###%
- **B)** Folding is governed by complex non-local atomic interactions that create a vast conformational search space — ###%
- **C)** Proteins constantly change structure in solution — ###%
- **D)** Amino acid sequences do not contain sufficient information to determine structure — ###%

No figure, diagram, equation or table.

## p-066 — AlphaFold's success suggests that:

**Vevox poll slide.** Top banner: "Join at: vevox.app", "ID: 118-309-615", dark red button reading **"Question slide"**, and the "###" counter field at top left. Each option is followed by an empty rounded-rectangle response field with a thin red left edge, and **0%** is printed at the far right of every option — no votes cast yet.

- **A)** Physics-based simulations are no longer useful for molecular biology — 0%
- **B)** Statistical learning from large structural datasets can capture implicit physical constraints — 0%
- **C)** Protein folding is simpler than previously believed — 0%
- **D)** Protein structures are determined primarily by local amino acid interactions — 0%

No figure, diagram, equation, table or explanatory text is present.
