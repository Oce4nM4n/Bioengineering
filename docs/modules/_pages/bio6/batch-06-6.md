## p-031 — Training machine learning methods

Multi-panel teaching figure (a–f) on a white slide with a red top rule; DTU logo top-left; red footer bar with "Date", "DTU", "Title" and the printed slide number 31 at bottom right.

Full citation printed at lower left:
Greener, J.G., Kandathil, S.M., Moffatt, L., *et al.* A guide to machine learning for biologists. *Nat Rev Mol Cell Biol* **23**, 40–55 (2022).

**Panel a — training/validation/testing split (schematic bars).**
Two horizontal stacked bars.
- Upper bar, left to right: a long blue block labelled "Training"; a short pink block; a short green block. Two grey dashed vertical rules run through the panel: one at the blue/pink boundary and one at the pink/green boundary. Above, the label "Used to train model" sits over the blue (train) region and "Used to assess performance" sits over the pink+green (validation+testing) region.
- Lower bar, annotated "k-fold cross-validation": five contiguous blue blocks of equal width followed by one green block of the same width. The blue blocks occupy the same horizontal extent as the Training+Validation portions of the upper bar; the green block aligns with the Testing block. The word "Validation" is printed between the two bars, centred over the blue blocks of the lower bar, indicating the k-fold row's blue blocks are the validation folds and the green block is the held-out test set.

**Panel b — One-hot encoding.** A legend at lower left gives two entries: "Category" (three small horizontal line/glyph swatches in blue, red, blue) and "Encoding" (a black arrow). Three rows, each: a coloured squiggle glyph → arrow → a category name → arrow → a 3-tuple with one component highlighted.
- Helix → $(1.0,\; 0.0,\; 0.0)$ — the "1.0" is filled pink, the other two components are pale blue.
- Sheet → $(0.0,\; 1.0,\; 0.0)$ — the "1.0" filled pink, the others pale blue.
- Coil → $(0.0,\; 0.0,\; 1.0)$ — the "1.0" filled pink, the others pale blue.

**Panel c — Continuous encoding.** Two rows.
- Upper row (a helix-style instance): a blue square → arrow → a white square → green square → blue square → arrow → $(0.00,\; 0.57,\; 1.00)$, with "0.57" filled green and "1.00" filled blue, "0.00" unfilled.
- Lower row: a purple square labelled "Pixel" → arrow → a trio of squares labelled "RGB values" (red, green, blue) → arrow → $(0.96,\; 0.42,\; 1.00)$, with "0.96" filled red, "0.42" filled green, "1.00" filled blue.
Colour is the encoding: component position = channel (R, G, B), fill colour = channel identity, printed number = channel intensity.

**Panel d — underfit / good fit / overfit.** Three small scatter panels in a row, each with blue circular data points and a red dashed fitted line.
- "Underfit": scattered blue points do not follow a curve; the red dashed line is straight and runs through the middle of the cloud, missing the pattern.
- "Good fit": blue points lie on a smooth arc; the red dashed curve follows them closely.
- "Overfit": blue points lie on a smooth arc but the red dashed curve wiggles, deviating from the points locally.
Legend at top of the panel: "Data point" (leader to a blue dot) and "Model" (leader to a red dashed segment). Captions under each: "Underfit", "Good fit", "Overfit".

**Panel e — Learning rate (schematic).** Axes: vertical arrow labelled "Loss", horizontal arrow labelled "Training time"; no numeric ticks or units. Three smooth curves all starting high at the top-left and decreasing:
- Green curve: falls steeply and flattens at the lowest loss; labelled "Good".
- Blue curve: falls slowly, still descending at the right edge; labelled "Too low".
- Red curve: falls quickly then levels off at a higher loss plateau; labelled "Too high".
Reading: loss is minimised when the learning rate is right; too small a rate converges slowly, too large a rate settles at a worse loss.

**Panel f — Early stopping (schematic).** Axes: vertical arrow labelled "Loss", horizontal arrow labelled "Time"; no ticks or units. Two curves: a blue curve labelled "Training set" that decreases monotonically and flattens near the bottom, and a red curve labelled "Validation set" that decreases, reaches a minimum, and then rises again. A vertical grey dashed line is drawn at the position of the red curve's minimum, marking where training should be stopped; the region to the right of it shows validation loss increasing while training loss keeps falling.

**What the text layer alone loses:** the vertical dashed rules delimiting train vs. assess and validation vs. test in panel a; the fact that the k-fold row's five blue blocks are validation folds under one shared held-out green test block; the highlight-colour coding of the one-hot and continuous encoding vectors (pink = the active category, red/green/blue = RGB channel identity); the green/blue/red curve-shape semantics of the learning-rate panel and their relative loss plateaus; the position of the early-stopping dashed line at the validation-loss minimum and the divergence of the two curves after it; the red-dashed-model-over-blue-points convention in the underfit/good-fit/overfit row; and the "Features → plot" grey arrow in the regression-type panels of the source review.

---

## p-032 — Training machine learning methods

The same slide as p-031 in content (identical title, identical six-panel figure a–f, identical citation and identical layout), re-rendered with the printed footer slide number 30 in the bottom-right corner. Recorded below in full because the page carries the figure itself.

Citation: Greener, J.G., Kandathil, S.M., Moffatt, L., *et al.* A guide to machine learning for biologists. *Nat Rev Mol Cell Biol* **23**, 40–55 (2022).

**Panel a — training/validation/testing split.** Upper stacked bar: blue block labelled "Training", then a pink block, then a green block; two grey dashed vertical rules crossing the panel (blue/pink boundary, pink/green boundary); labels above, "Used to train model" over the train region and "Used to assess performance" over the validation+testing region. Lower bar annotated "k-fold cross-validation": five equal blue blocks followed by one green block; the word "Validation" is printed between the bars over the blue blocks.

**Panel b — One-hot encoding.** Legend: "Category" (blue, red, blue glyph swatches) and "Encoding" (arrow).
- Helix → $(1.0,\; 0.0,\; 0.0)$, "1.0" filled pink.
- Sheet → $(0.0,\; 1.0,\; 0.0)$, "1.0" filled pink.
- Coil → $(0.0,\; 0.0,\; 1.0)$, "1.0" filled pink.

**Panel c — Continuous encoding.**
- Blue square → white square → green square → blue square → $(0.00,\; 0.57,\; 1.00)$; "0.57" filled green, "1.00" filled blue.
- Purple square labelled "Pixel" → three squares labelled "RGB values" (red, green, blue) → $(0.96,\; 0.42,\; 1.00)$; "0.96" filled red, "0.42" filled green, "1.00" filled blue.

**Panel d — underfit / good fit / overfit.** Three scatter panels, blue data points plus a red dashed model line: "Underfit" (straight dashed line through a scattered cloud), "Good fit" (dashed curve hugging the points), "Overfit" (wiggling dashed curve deviating locally from the points). Legend "Data point" (blue dot) and "Model" (red dashed line).

**Panel e — Learning rate.** Vertical axis "Loss", horizontal axis "Training time", no ticks. Green curve drops fastest to the lowest plateau, labelled "Good"; blue curve drops slowly, labelled "Too low"; red curve drops then plateaus at a higher loss, labelled "Too high".

**Panel f — Early stopping.** Vertical axis "Loss", horizontal axis "Time", no ticks. Blue "Training set" curve falls and flattens; red "Validation set" curve falls to a minimum then rises; vertical grey dashed line at the red minimum marking the early-stopping point.

**What the text layer alone loses:** identical to p-031 — dashed-rule boundaries, colour-coded encoding components, relative curve shapes/plateaus, and the early-stopping line position are all graphical only.

---

## p-033 — Traditional machine learning methods

White slide, red top rule, DTU logo top-left, red footer bar with printed slide number 33.

Left-hand column of three italic pull-quotes (each the method name followed by an application):
- "Linear regression? Great for predicting gene expression based on sequence."
- "Random forests? Used in early models to classify active vs inactive compounds in drug discovery."
- "Support vector machines? Used to predict which parts of a protein might bind to an antibody."

**Panel a — Regression.** Scatter plot with vertical axis "Weight" and horizontal axis "Height" (no ticks or units). Blue circular data points rising roughly linearly from lower-left to upper-right, with a red dashed straight line fitted through them. Labels: "Data point" (leader to a blue dot), "Model" (leader to the red dashed line). A wide grey arrow labelled "Features" points from the lower-left corner into the plot.

**Panel b — SVM.** Schematic 2-D plot, axes drawn but unlabelled. Blue points clustered in the upper-left, labelled "Ordered protein"; pink/red points in the lower-right, labelled "Disordered protein". A solid red diagonal line running lower-left to upper-right is labelled "Separating hyperplane" (label written along the line); two parallel red dashed lines flanking it are labelled "Margin".

**Panel c — Gradient boosting.** Left: a vertical stack of small decision-tree schematics (each a light-blue square containing "+" and "−" symbols) joined by a brace, with an arrow pointing right to a larger decision tree made of light-blue and pink squares containing "+" and "−" signs, whose leaves are the "+"/"−" predictions. To the right of the tree, two vertical labels: "Drug property 2" (blue) and "Drug property 1" (pink/red). Legend box below: "+ Active" (blue plus) and "− Inactive" (pink minus).

**Panel d — PCA.** Scatter plot with the original axes "Weight" (vertical) and "Height" (horizontal); blue and red points. Two red dashed direction lines through the cloud: one running lower-left to upper-right labelled "PC1" at its upper-right end, and one running lower-right to upper-left labelled "PC2" at its lower-left end. The point cloud is elongated along PC1.

**Panel e — Clustering.** Axes "Gene 2 expression" (vertical) and "Gene 1 expression" (horizontal), no ticks. Three overlapping translucent elliptical clusters: a blue ellipse upper-left containing blue points, a red/pink ellipse lower-left containing red points, and a smaller purple ellipse to the right containing purple points. A leader line labels the purple cluster "Cell types".

**What the text layer alone loses:** the ordering of the axes and their quantity names (Weight vs. Height in a and d; Gene 1 vs. Gene 2 expression in e), the "Features" input arrow, the geometric meaning of PC1/PC2 as dashed directions orthogonal-ish through the cloud, the bracket-plus-arrow chaining that expresses "many weak trees combined into one tree" in the gradient-boosting panel, the hyperplane/margin sandwich in the SVM panel, and the per-point blue/red class colouring of the regression and PCA panels.

---

## p-034 — Neural network methods

White slide, red top rule, DTU logo top-left, red footer bar with printed slide number 34. Five panels a–e.

**Panel a — Multilayer perceptron.** Feed-forward network drawn left to right with fully connected grey edges between layers. Leftmost layer: three purple/magenta nodes labelled "Molecular properties" (leader line) and "Input" below. Then two hidden layers of blue nodes (four nodes per layer) labelled "Hidden layers" below. Rightmost layer: two salmon/red nodes labelled "Toxicity prediction" (leader) and "Output" below.

**Panel b — Convolutional neural network.** Left: a stack of pixelated image planes in purple/blue labelled "Microscopy image". Dashed guide lines converge onto a blue rectangular plane labelled "Filter". From the filter, dashed guides lead to a second grid labelled "Next layer" in which one cell is highlighted in red (the detected feature).

**Panel c — Recurrent neural network.** Top: "DNA sequence" with the letters A, C, T, C above four circles. The four top circles are purple and labelled "Input" at the left; each sits above a blue circle in a horizontal row labelled "Hidden state", with arrows chaining the blue nodes left to right (recurrent connections). Below each blue node is a red circle, labelled "Output" at the left, with the printed values 0.4, 0.8, 0.7, 0.3 under the four output nodes respectively. Caption below: "Transcription factor binding".

**Panel d — Graph convolutional network.** Left: a molecular/network graph of blue and purple nodes joined by grey edges, annotated "Protein" and "Protein–protein interaction", captioned "Layer". A black arrow points right to a second, similar graph captioned "Next layer", in which one node is drawn in red and labelled "Updated node features".

**Panel e — Autoencoder.** Left: "Protein sequence" written vertically with the letters R, G, A, D, I top-to-bottom beside a column of purple nodes. Column labelled "Encoder neural network" (rotated text), containing a purple node column and a blue node column. Centre: a tall blue rectangle labelled "Latent representation", containing a smaller darker blue rectangle inside it (the narrow code). Right: a column labelled "Decoder neural network" (rotated text), containing a blue node column and a purple node column, leading to a right-hand "Protein sequence" column of purple nodes with the letters R, G, A, E, I top-to-bottom — the fourth letter differs from the input's "D".

**What the text layer alone loses:** the network topology (layer counts, node counts, full connectivity), the node colour convention (purple = input, blue = hidden, salmon = output; red = updated node / detected feature), the recurrent arrows in the RNN hidden row and the numeric output 0.4 / 0.8 / 0.7 / 0.3 for bases A/C/T/C, the funnel shape of the encoder–latent–decoder bottleneck, and the input-vs-reconstruction letter difference (D → E) that makes the autoencoder's imperfect reconstruction visible.

---

## p-035 — (no slide title printed; table/diagram of algorithms and applications)

White slide, red top rule, DTU logo top-left, red footer bar (no printed slide number visible on the footer other than the standard "Date / DTU / Title" fields). The entire slide is one diagram: a two-column table with two vertical category bands on the far left.

Column headers (boxed at the top of the two columns):
- "Frequently used algorithms for biomedical research"
- "Example usage (data type)"

Left vertical bands (grey, rotated text): "Supervised learning" (upper) and "Unsupervised learning" (lower).

Under **Supervised learning**:
- Sub-band "Machine learning" (teal), rows on a light-blue background, each with a small illustrative icon in its own cell:
  - SVM — icon: a scatter with a dashed separating line — "Cancer vs healthy classification (gene expression)"
  - KNN — icon: a scatter with circled neighbourhoods — "Multiclass tissue classification (gene expression)"
  - Regression — icon: a scatter with a fitted line and axis arrows — "Genome-wide association analysis (SNP)"
  - Random forest — icon: a cluster of small circles forming a tree-like blob — "Pathway-based classification (gene expression, SNP)"
- Sub-band "Deep learning" (green), rows on a light-green background:
  - CNN — icon: a stack of striped/filter layers — "Protein secondary structure prediction (amino acid sequence)"
  - RNN — icon: a chain of nodes with arrows — "Sequence similarity prediction (nucleotide sequence)"

Under **Unsupervised learning**:
- Sub-band "Clustering" (tan/brown), rows on a light-peach background:
  - Hierarchical — icon: a dendrogram/tree diagram — "Protein family clustering (amino acid sequence)"
  - K-means — icon: a scatter with coloured clusters and cross marks at centroids — "Clustering genes by chromosomes (gene expression)"
- Sub-band "dimensionality reduction" (mauve/dark rose), rows on a light-pink background:
  - PCA — icon: a scatter with dashed principal-component axes — "Classification of outliers (gene expression)"
  - tSNE — icon: a small coordinate box with a point cloud — "Data visualization (single cell RNA sequencing)"
  - NMF — icon: a matrix with an X mark — "Clustering gene expression profiles (gene expression)"

Each example-usage bullet is preceded by a small square bullet; parenthesised items are the data type.

**What the text layer alone loses:** the three-tier hierarchy (learning paradigm → method family → individual algorithm), the colour banding that separates supervised from unsupervised and ML from DL from clustering from dimensionality reduction, the icon per algorithm that indicates what the method does graphically (separating line, neighbourhoods, dendrogram, centroid crosses, PC axes, matrix), and the implicit mapping of algorithm to data type in parentheses.

---

## p-036 — (title partly obscured) …explanation is most consistent with this observation?

Interaction/"question slide" layout on a white slide with a red top rule and a red footer bar ("Date", "DTU", "Title"). A dark-red rounded pill at the top right reads "Question slide".

The title is rendered in large bold dark type but its first line is **obscured by overlapping overlay elements**: a dark-red rounded rectangle at the top-left (with a white person/avatar icon and the literal text "###") sits on top of the first line, and a rotated/garbled text fragment is superimposed on the same line. Readable literal fragments of the first line: "of poor or new experimental data.<br>Whi" (the "<br>" is printed literally as text). Fully readable remainder of the title, on two lines:
- "explanation is most consistent with this"
- "observation?"

Answer options, each in bold dark text with a red "A)" / "B)" / "C)" / "D)" label, followed by an empty rounded response box (thin grey outline with a short red vertical stroke at its left edge) and a percentage readout on the far right:
- A) The optimisation algorithm failed to converge — 0%
- B) The model learned dataset-specific noise and spurious correlations — 0%
- C) The training dataset was too large — 0%
- D) The model architecture lacks sufficient parameters — 0%

Below option D the slide is blank white for roughly the lower two-thirds of the page — no figure, table or diagram is present, so no figure can be recorded for this page.

**What the text layer alone loses:** that this is a live poll/question slide (the "Question slide" tag, the four answer input boxes, and the four "0%" vote readouts showing the poll has not been answered); the top line of the question is not fully recoverable from the render because of the overlapping red pill and the stray "###" / "<br>" overlay artefacts.
