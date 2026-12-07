## bio6 p-091 — Targeting intracellular antigens

**Left figure (no caption/label):** large ribbon ("cartoon") rendering of a protein complex, mostly light grey with a teal/green coloured domain in the central-lower region and a small pink/red element (peptide) at the teal/grey interface; a few detached grey ribbon fragments float above the main body (suggesting disordered/other pMHC copies or a pMHC–binder ensemble). No axes, no labels, no scale bar.

**Right figure — boxed schematic (thin red border), title printed top-left inside box: "pMHC presentation"**
- Top third = the CD8 T cell side. Two horizontal blue lines = the T-cell membrane. At the right, a green/teal transmembrane receptor complex labelled **TCR** (label in a green box) reaches down through the membrane to a magenta/pink element labelled **pMHC** (label in a pink box) sitting on the lower membrane (the APC side), with a small red peptide drawn between the TCR and the pMHC. A small green transmembrane stalk on the left of the TCR is labelled **CD8**. The label **"CD8 T cell"** sits at the top right, above the membrane.
- Bottom two thirds = the APC cytosol (pale blue background). At left, the label **"Cytosolic protein"** sits above a small icon of a red-and-blue helical ribbon. A curved black arrow runs from that protein down/right to a cluster of ~6 small pink/magenta dots labelled **"Peptides"**. A straight black arrow runs right from the peptides to a grey double-ringed circle (vesicle/endosome) containing a small magenta pMHC-like object. A vertical black arrow runs up from the vesicle to the pMHC embedded in the lower (APC) membrane beneath the TCR.
- Bottom-left inside the box, small blue italic caption: *"Antigen-presenting cell (APC)"*.
- Argument the diagram makes: cytosolic protein is cleaved into peptides, peptides are loaded onto pMHC in a vesicle, pMHC is delivered to the cell surface, and the CD8 T cell's TCR recognises the peptide only in the context of that pMHC.

**Body text (below the box, verbatim):**
- "**Intracellular peptides are presented** on **Major Histocompatibility** Complex (pMHC)" — "Intracellular peptides are presented" and "Major Histocompatibility" are bold.
- "T cell receptors (TCRs) only bind the **peptide in the context of a** MHC (pMHC) but..." — "peptide in the context of a" bold.
- "... However, TCRs are **challenging to engineer for specificity and affinity**" — the bold phrase is "challenging to engineer for specificity and affinity".

**What the text layer alone loses:** the topological chain APC cytosol → peptides → vesicle loading → surface pMHC → TCR engagement; the fact that CD8 is a separate co-receptor next to the TCR; the spatial fact that the TCR binds from the T-cell side across the two membranes while the peptide sits buried in the pMHC groove; that the peptide (not the pMHC) is the specificity determinant.

**No equations, no tables, no graphs, no numeric values on this slide.**

## bio6 p-092 — Generative de novo design of binders

**Single large left-to-right pipeline diagram (no axes, no numeric values).** Stages, in order, each with a bold two-line label above it and a horizontal black arrow between stages:

1. **"pMHC target"** — grey ribbon/cartoon rendering of a pMHC complex, with a red/pink peptide strand lying in the binding groove.
2. **"Backbone generation (RFdiffusion)"** — two structures: (a) the same grey pMHC target with a cluster of ~40 small **blue dots** scattered over one face of it, then an internal right-arrow to (b) a generated grey backbone carrying a blue/purple helical-bundle domain bound on top. Bullet under the stage: "• Hotspots".
3. **"Sequence design (ProteinMPNN)"** — a compact helical-bundle protein rendered as a ribbon with blue/grey helices and red/orange surface patches plus small yellow dots. Bullet: "• Temperature".
4. **"Computational filtering (AF2)"** — two panels side by side: (a) a **blue heat map / matrix** (rows×columns of pale-to-dark blue cells) with a solid dark-navy square block in the upper-left region and a paler vertical stripe on the right; (b) a **scatter plot** of many small blue points with a clear diagonal band running from lower-left to upper-right, plus a separate small horizontal scatter band above the main cloud. Bullets: "• IpAE", "• PLDDT".
5. **"Hit Designs"** — a blue helical-bundle ribbon structure (the same fold as the sequence-design output). Arrow right to bold **"Lab Testing"**.
6. From **"Lab Testing"** a line drops down and an **arrow points left**, labelled **"Diversification"**, feeding the stage below.
7. **"Seq Div (MPNN)"** and **"Partial Dif (RFdiffusion)"** — two sub-branches under "Hit Designs". "Seq Div (MPNN)" points down to a **pink/magenta helical-bundle** structure (bullet "• Temperature"). "Partial Dif (RFdiffusion)" points down to a grey structure whose upper region is highlighted in **bright green** (bullet "• Timesteps").
8. **Two long feedback arrows** run along the bottom and turn upward: one rises with an arrowhead into the **"Sequence design (ProteinMPNN)"** column (fed from the "Timesteps" / Partial Dif branch), the other rises with an arrowhead into the **"Computational filtering (AF2)"** scatter panel (fed from the "Seq Div (MPNN)" branch).

**What the text layer alone loses:** the closed-loop nature of the workflow (design → filter → lab test → diversify → back into sequence design and into filtering); that the blue hotspot dots define where the binder is asked to sit; that the AF2 filter combines a per-residue matrix (IpAE) and a global confidence score (PLDDT); that diversification is implemented as sequence-level (MPNN) and partial-diffusion (RFdiffusion) re-sampling with "Temperature" and "Timesteps" as the two named control knobs.

**No equations, no tables, no numeric values on this slide.**

## bio6 p-093 — De novo design of pMHC binders

**Left panel — "pMHC top view"** (label printed above the structure): a large **green** ribbon rendering of the pMHC viewed from above. A grey peptide backbone lies in the central binding groove, with a **salmon/red** helix or loop segment running through the middle and a second red/salmon patch to the right of the groove.

**Centre text (bold, two lines):** "NY1 Library" / "44 minibinder".

**Right-centre text stack:**
- "**NY-ESO-1**" (bold black)
- "**SLLMWITQC/HLA-A*02:01**" (bold red) — the epitope peptide and the HLA allele
- "Tumour associated antigen (TAA)"

**Right-centre structure — grey ribbon rendering** of the designed binder in complex with the pMHC; the binder is a small **grey helical/loop domain** with a **red helical segment** at the top, sitting on the upper part of the large grey pMHC scaffold (α-helices and β-strands visible, long grey helices descending to the bottom). Under the structure: bold **"Crystal structure"**, then "PDB ID: 2bnr", then a red line "**190 Å**" at the very bottom edge of the slide (the line is clipped by the slide boundary — only "190 Å" is legible).

**Far-right vertical column of four flat icons, each with a caption:**
1. "Breast cancer" — grey human torso silhouette, with a circular inset showing a cross-section of breast tissue (pink/red lobules, orange/yellow lesion).
2. "Ovarian cancer" — pink/red uterus with fallopian tubes and ovaries.
3. "Skin cancer" — tan/cream circle (skin) with a dark irregular black-brown lesion in the centre.
4. "Lung cancer" — pink/grey pair of lungs with dark spots on both lobes and a blue trachea.

**Bottom-left:** a small head-and-shoulders photograph of a man (light-skinned, short dark hair, smiling, wearing a dark jacket over a white shirt), with the name label "**Darian Wolff**" to the right of the photo.

**What the text layer alone loses:** that the NY1 library contains 44 minibinders; that the design target is the NY-ESO-1 SLLMWITQC peptide presented by HLA-A*02:01; the top-view orientation of the pMHC with the peptide buried in the green MHC fold; that the crystal structure's binder is a small domain docked on top of the pMHC (red helix at the interface); and that the four icons place the same antigen/TAA in breast, ovarian, skin and lung cancer.

**No equations, no graphs, no axes, no table.**

## bio6 p-094 — Killing assay using NY1-B04 CAR T cells

**Left half — "IMPAC-T cells"** (label centred above the drawing): a large round cell drawn as a pale blue/white sphere with a wavy blue outline (membrane) and a pale-blue inner cytoplasm. Around its perimeter sit **eight teal/sea-green irregular blob shapes** (one large one at top, smaller ones at upper-left, left, lower-left, bottom, lower-right, right, upper-right) — these represent the surrounding T cells. Inside the IMPAC-T cell, three stacked **vertical rounded rectangles** form a CAR construct schematic, each a labelled domain, drawn from top to bottom as:
- teal/green box: **"CD8α"** (label written vertically, text rotated 90°)
- green box: **"CD28"** (vertical label)
- purple/blue box: **"CD3ζ"** (vertical label)

**Right half — "A375 NY-ESO⁺"** (label centred above the drawing): a cluster of **five tan/peach stellate cells** with dark-peach irregular nuclei and many thin spiky processes radiating from the cell bodies; one large cell in the centre with a long pointed process reaching left, three smaller cells behind/above it, and one small cell at the lower right.

**Between the two cell populations:** a **dark-purple CAR/receptor schematic** drawn as a rounded horizontal receptor with a stubby purple stalk and a **red/magenta circular tip** at its left end, the stalk inserted into the left edge of the large A375 cell and pointing rightwards toward the cancer cells. The arrangement shows the engineered IMPAC-T cell (with its CD8α–CD28–CD3ζ CAR) engaging the NY-ESO⁺ A375 melanoma cells.

**What the text layer alone loses:** the architecture of the CAR (CD8α extracellular scFv-binding domain → CD28 costimulatory → CD3ζ signalling, in that order); that the target cells are stellate/spindle-shaped A375 melanoma cells rather than round; that the T cells surround the tumour cell; and that the CAR's antigen-binding tip (red) is the point of contact.

**No equations, no graphs, no numeric values, no table.**

## bio6 p-095 — AI-guided T-cells kill cancer

**Two side-by-side phase-contrast + fluorescence micrographs, same scale, same acquisition settings:**
- **Left panel caption (above):** "UTD T cells 1:1" (UTD = untransduced control).
- **Right panel caption (above):** "NY1-B04 CAR T cells 1:1".

**Panel content (both):** grey phase-contrast field densely populated by small round cells (bright white rings / halos, ~30–60 px across) interspersed with **bright orange/red elongated, spread, spindle/amoeboid cells** (the dead/dying cells, rendered by the orange overlay). Left panel (UTD): orange spread cells are scattered throughout but relatively sparse; a few larger clumps of orange near the top-centre and left edge. Right panel (NY1-B04 CAR T): noticeably **more orange spread cells** overall and they are larger/more confluent in several regions (upper-left, centre, right edge), with several dense orange clusters; more small round phase-bright cells are also visible.

**Instrument/scale annotations printed on both panels:**
- Bottom-right of each panel: a white scale bar labelled "**100 μm**".
- Bottom-left of each panel: a yellow/white metadata overlay reading "**1.48 x 0.65 mm, 0.57 mm²**" (dimension and area of the imaged field).
- Small yellow time stamps ("**200**") appear near the bottom-left and left-middle of each panel, indicating elapsed time in seconds during the live-imaging movie.

**Footer citation (printed in the red band):** `Khy Jonansen, "" SR Headrup", and TP Jenkins" (2025) Science` — the author list is partially garbled/overlapping in this render; the legible tokens are "Khy Jonansen", "SR Headrup", "TP Jenkins", "(2025) Science".

**What the text layer alone loses:** the side-by-side visual comparison of identical field areas (1.48 × 0.65 mm, 0.57 mm²) with the same 100 μm scale bar; that the orange signal (cell death/spread) is visibly more extensive with NY1-B04 CAR T cells than with UTD control T cells; that the images are stills from a time-lapse (the "200" second stamps); and the absolute spatial scale.

**No equations, no graphs/axes, no table.**

## bio6 p-096 — AI-guided T-cells kill cancer

**Left-hand annotation (plain text, no bullet):** "Rapid killing of cancer cells".

**Graph (centre-right) — line graph with error bars:**
- **Y-axis (label split over two lines):** "**A375 Area Confluence**" / "**Normalised to D0 (%)**" — i.e. percentage of A375 target-cell area confluence, normalised to the day-0 (D0) value. Range **0 to 500**, labelled ticks at **0, 100, 200, 300, 400, 500**.
- **X-axis:** "**hours**", range **0 to 80**, labelled ticks at **0, 20, 40, 60, 80**. Data points run from 0 h to ≈66 h (no data between ~66 h and the 80 h axis end).

**Legend (four entries, in this order):**
1. Open orange/red **triangle** on a line — `NY1-B04*BIKE 1:1`
2. Filled black **triangle** on a line — `UTD 1:1`
3. Open orange/red **circle** on a line — `NY1-B04*BIKE 0.5:1`
4. Filled black **circle** on a line — `UTD 0.5:1`

**Series behaviour:**
- All four series start at ≈**100 %** at t = 0 h (normalised baseline).
- The two **UTD** (control) series rise steeply and roughly exponentially: together they climb from 100 % at 0 h through ≈150 % (~15 h), ≈180 % (~25 h), ≈220 % (~35 h), ≈280–300 % (~45 h), ≈330–360 % (~55 h) and end at ≈**375 %** (filled triangle, UTD 1:1) and ≈**420 %** (filled circle, UTD 0.5:1) at ~66 h. The filled-circle series lies slightly above the filled-triangle series from ~45 h onward. Both carry visible vertical error bars (small relative to the values).
- The two **NY1-B04\*BIKE** (orange, open-marker) series stay **flat and low**: they hold ≈100 % for the first ~10 h, then decline slowly to ≈80 % (~30 h), ≈70 % (~45 h) and ≈**55–65 %** at ~65 h. The triangle (1:1) and circle (0.5:1) traces nearly overlap throughout, with the triangle ending marginally lower (~55 %) and the circle marginally higher (~65 %). Error bars on these are small.

**Statistical annotations (right of the plot):** two vertical black comparison bars spanning roughly 200–380 % on the y-axis, at x ≈ 68 h and x ≈ 72 h, annotated with "**\*\***" and "**\*\*\***" respectively (asterisks printed vertically stacked next to each bar), marking significance for the endpoint comparison between the CAR-T and UTD curves.

**Footer citation (red band, same as p-095):** `Khy Jonansen, "" SR Headrup", and TP Jenkins" (2025) Science` (author string partially garbled in the render; legible tokens: "Khy Jonansen", "SR Headrup", "TP Jenkins", "(2025) Science").

**What the text layer alone loses:** the y-axis is a *confluence* (area) readout normalised to day 0, not a cell count — so a flat 100 % means the tumour-cell area is not increasing at all; the axis ranges (0–500 % over 0–80 h) and the ~66 h last data point; the marker/colour encoding (orange open = NY1-B04\*BIKE at 1:1 and 0.5:1, black filled = UTD at 1:1 and 0.5:1); the magnitude of the effect (control confluence grows 4× while CAR-T-treated stays flat-to-declining); the presence of error bars and the two significance brackets; and that the CAR-T effect is essentially independent of the 1:1 vs 0.5:1 ratio.

**Equations:** none. **Tables:** none.
