# BIO6 — survey digest, part 1

Module: BIO M06 "AI and big data in biology", DTU course 27020 Bioengineering; lecturer Timothy Jenkins (tpaje@dtu.dk), Center for Antibody Technologies. Notes s-01.md to s-10.md cover ~60 slides; no exercise-sheet pages exist in the source, but the deck contains ~9 live Vevox multiple-choice questions (listed at the end).

## Candidate topics

### Module framing: AI turns biology into an engineering discipline
- Sources: s-01.md, s-02.md
- Covers: Title card and lecturer credentials (leads a >50-researcher AI-protein-design group, heads the Center for Translational Protein Design, CEO of AffinityAI), with the thesis quote "AI is transforming biology from a discovery into an engineering discipline." "Why should engineers care" argues biology is an extreme-scale information problem — DNA as a 3-billion-character codebase, nanoscale self-replicating machines. Learning objectives: what data biology can supply for computational work, and how ML/computation can be used in biology. Two opening audience polls ask how AI/ML is used in the audience's own domain and how Bio AI is relevant to it.
- Quantitative content: course number 27020; module code M06; ">50 researchers"; "multi-million-euro" partnerships; DNA = 3-billion-character codebase; Vevox session ID 118-309-615.
- Figures: node-and-edge network background graphic (p-001); lecturer portrait (p-002); AffinityAI wordmark (p-002); AI-chip illustrations on the poll slides (p-003 to p-006); "TRUST ME... I'M AN ENGINEER" torch meme (p-007); decorative double-helix render (p-008).

### Big data in biology: omics taxonomy and genomics success stories
- Sources: s-02.md, s-03.md
- Covers: Section divider claiming biology generates more data than YouTube every second. A hub-and-spoke diagram enumerates the omics families (genomics, proteomics, transcriptomics, epigenomics, metabolomics, metagenomics, glycogenomics, pharmaco-genomics, multiomics). Two genomics success stories: personal genomics (13 years for the first human genome, thousands analysed overnight with AI; a real AncestryDNA result screenshot where a database update changes reported ethnicity), and SARS-CoV-2, where open sequence data gave a dated phylogeny, a mutation heat map and a spike-protein structure panel locating mutations in the receptor-binding domain.
- Quantitative content: 13 years for the first human genome; thousands of genomes analysed per night; AncestryDNA split 64% Great Britain / 21% European Jewish / 8% Europe West / 7% Other; sampling dates 2021-12-31 South Africa, 2022-05-05 India, 2022-05-15 India (twice); ~20 spike residue codes (N501Y, E484K, S494P, S477N, D614G, K417N, L452R, T716I, S982A, A701V, R346T, Q493R, G446S, P681H, T95I, L18F, H69*, V70*, Y144*, C14*, E236*, S247N).
- Figures: omics hub-and-spoke panel with DNA helix and overlapping circles (p-010); History-channel reaction still (p-011); AncestryDNA pie chart plus world map with overlapping ethnicity ellipses (p-012); SARS-CoV-2 phylogeny + heat map, Nature Microbiology article screenshot (doi 10.1038/s41564-021-00996-0), spike trimer with RBD in red and per-variant residue grid (p-013).

### Multiomics: from data integration to predictive biology
- Sources: s-03.md
- Covers: Biology as an integrated data problem, read left to right as compounds to genes to functions to cells to diseases, with an entangled biological network turned into data integration ("descriptive biology") and then machine learning ("predictive biology"). Three concrete uses: multi-task property prediction from a molecular graph through a deep network; generative design of new small molecules with a variational autoencoder over a continuous latent space Z; and benchmarking on MoleculeNet. Then a typed biomedical knowledge graph (genes as hub, typed directed edges, "Is a" hierarchy, pathway/compartment cross-talk) redrawn as an untyped hairball, and a yeast interactome compressed by network embedding into a 2-D projection that keeps local module structure and a global separation axis.
- Quantitative content: MoleculeNet table — QM7 7,100; QM7b 7,210 (14 tasks); QM8 21,786 (12); QM9 133,885 (12); ESOL 1,128; FreeSolv 642; Lipophilicity 4,200; SAMPL 437,829; MUV 93,087 (17); HIV 41,127; PDBbind 11,908; BACE 5,316; BBBP 2,036; Tox21 7,831 (12); ToxCast 8,575 (6); SIDER 1,427 (27); ClinTox 1,478 (2) compounds. Network ~8 input / ~8 hidden / 3 output nodes; encoder ~8 circles to ~10 hexagons; decoder ~10 hexagons to ~8 circles; 4 predicted properties (ADRB1, ADRB2, CY3A4, GUP1B); 12 entity classes, ~18 relationship verbs; 5 modules mapping to 5 point clouds in the 2-D projection.
- Figures: five-level biology chain over three panels (large biological network, network exploration, node embeddings) with descriptive-to-predictive arrow (p-015); property-prediction pipeline with checkpoint/embedding/output squares (p-016a); VAE encoder-decoder with Z density curves "collection of real molecules" vs "collection of new molecules" (p-016b); MoleculeNet benchmark table in four blocks (p-016c); typed knowledge graph and hairball (p-017); yeast interactome and its 2-D vector projection annotated "Local properties" / "Global properties" (p-018).

### Why biology is a big-data science: heterogeneity, multimodality, stochasticity
- Sources: s-04.md, s-05.md
- Covers: Machine learning is introduced as the only way to make sense of biological chaos (a chalkboard of equations crossed by a fully connected neural network). Three live polls then argue the lecture's case: big-data biology is about integrating heterogeneous multi-scale data types, not dataset size (option B wins clearly); combining genomics, proteomics and imaging helps disease modelling because modalities capture complementary processes at different scales (option B near-unanimous); and biology is harder to model than engineered systems because of stochastic interactions across many coupled spatial and temporal scales (option A is the intended answer; the results slide never renders its percentages).
- Quantitative content: none beyond poll placeholders — 0% pre-answer readouts, ##.##% on results slides, ###.### participant count, session 118-309-615; relative bar widths only (B ≈ 1/5 of box on p-021, B ≈ 1/4–1/3 on p-023). Neural-network schematic visually ~8 layers, ~8 / ~5–7 / 3–4 nodes.
- Figures: chalkboard-plus-neural-network landscape graphic (p-019); four-option poll rows with red bars (p-020 to p-025).

### AI foundations: definitions, taxonomy, and choosing a method
- Sources: s-05.md
- Covers: Section divider framing AI as the bridge between biology and engineering (split brain / circuit-board image). Nested-set diagram defining AI (subset of computer science enabling tasks traditionally done by humans), ML (subset of AI that learns from data without being specifically programmed) and DL (sub-field dealing with information with a logic structure similar to how a human draws conclusions). A flower taxonomy splits ML into unsupervised (dimensionality reduction, clustering), supervised (classification, regression) and reinforcement learning, each with application examples and a plain-language analogy. A decision-tree flowchart walks from "Define task" and "Obtain data" through test-set formation and conditional questions (sufficient data, feature count, entity connections, data modality, target type) to concrete model families.
- Quantitative content: none (only the "2D/3D" and "1D" qualifiers inside model names).
- Figures: split brain/circuit-board full-bleed illustration (p-026); AI ⊃ ML ⊃ DL nested boxes with icons (p-027); six-lobed ML flower with application labels and analogies (p-028); press-scrum photograph as a rhetorical media-attention image (p-029); grey-blue/pink method-selection flowchart (p-030).

### Training and validating ML models
- Sources: s-06.md
- Covers: A six-panel review figure (Greener et al. 2022, Nat Rev Mol Cell Biol 23, 40–55) covering train/validation/test splitting and k-fold cross-validation, one-hot versus continuous feature encoding, underfit/good-fit/overfit, learning-rate choice and early stopping. The same figure appears twice (pages 31 and 30, footer numbering out of order) so it should be treated as one topic. Also the framing of supervised learning as search over parameter space to minimise a prediction-error objective, with the classic failure mode of a model that learned dataset-specific noise.
- Quantitative content: one-hot vectors (1.0, 0.0, 0.0) / (0.0, 1.0, 0.0) / (0.0, 0.0, 1.0) for Helix/Sheet/Coil; continuous encodings (0.00, 0.57, 1.00) and pixel RGB (0.96, 0.42, 1.00); k-fold row = 5 validation folds + 1 held-out test block; 2 dashed split rules; all encodings in [0, 1].
- Figures: panel a train/validation/test and k-fold bars; panel b one-hot; panel c continuous vs RGB pixel encoding; panel d underfit/good fit/overfit scatters; panel e loss-vs-training-time curves ("Good", "Too low", "Too high"); panel f early stopping (training vs validation loss, dashed stop line).

### Classical ML methods and their biomedical uses
- Sources: s-06.md
- Covers: The four classical methods plus clustering, each diagrammed and paired with a biomedical application — linear regression (weight vs height), support vector machines (ordered vs disordered protein with separating hyperplane and margin), gradient boosting (stacked small trees with +/− leaves predicting drug properties), and PCA (PC1/PC2 directions through a weight-height cloud), with clustering as ellipses of cell types in gene 1 / gene 2 expression space. A reference table maps 11 algorithms across two paradigms: supervised (SVM, KNN, regression, random forest; CNN, RNN) and unsupervised (hierarchical, K-means; PCA, tSNE, NMF), each with an example usage and data type.
- Quantitative content: 11 algorithms in 4 families under 2 paradigms — 6 supervised (4 ML + 2 DL) and 5 unsupervised (2 clustering + 3 dimensionality reduction); no numeric values printed.
- Figures: five method schematics (p-033 a–e); two-column "Frequently used algorithms for biomedical research" table with icons (p-035).

### Neural network architectures used in biology
- Sources: s-06.md
- Covers: Five architectures with input, hidden/output layers and biological task — multilayer perceptron (molecular properties to toxicity prediction), convolutional network (microscopy image through filter layers), recurrent network (DNA sequence to transcription-factor binding), graph convolutional network (protein and protein–protein interaction graphs, updated node features), and autoencoder (protein sequence compressed to a latent representation and reconstructed). The autoencoder's reconstruction error (D reconstructed as E) is the slide's implicit illustration of imperfect learning.
- Quantitative content: MLP 3 input / 2 hidden layers of 4 / 2 output nodes; RNN over DNA A, C, T, C printing outputs 0.4, 0.8, 0.7, 0.3; autoencoder input R, G, A, D, I reconstructed as R, G, A, E, I.
- Figures: p-034 panels a–e (MLP, CNN, RNN, GCN, autoencoder with "Latent representation" block).

### Why biology is hard for AI, and ten rules for deep learning in biology
- Sources: s-07.md, s-08.md
- Covers: A poll asks "Why is biology hard for AI?" and the results slide body never renders, so the answer comes from the next slide: five reasons — noisy data, few labels, expensive experiments, high dimensionality, physics constraints. Ten practical tips follow, each with a one-line justification (method choice, baselines, reproducibility, data knowledge, architecture, hyperparameter optimisation, overfitting mitigation, interpretability, avoiding over-interpretation, research ethics). A further poll asks why deep neural networks suit sequences and structures (answer: nonlinear function approximation without explicit feature engineering, not the three distractors).
- Quantitative content: 5 named difficulties; 10 tips numbered 1–10; poll readouts only 0% and ##.##% placeholders.
- Figures: empty VeVox results frame (p-043); five round bullet list (p-044); ten honeycomb icons in two columns, each icon matching its tip (p-045).

### AI in Biosciences: applications map and the PROTEIN embedding pipeline
- Sources: s-08.md
- Covers: A hub-and-spoke map of AI in Biosciences branching from three capabilities (smart decision making, research and data analysis, reduction in human error) into four application domains: medical biotechnology (precision medicine, patient care assistance, drug discovery, healthcare system analytics), animal biotechnology (growth-yield prediction, optimisation of food production and energy balance, disease prediction and prevention), industrial biotechnology (intelligent biomanufacturing, bioreactor design for optimal yield) and agriculture (soil and crop health monitoring, precision farming). Then the PROTEIN slide: embeddings funnel into seven prediction tasks — binding sites, disorder/flexibility, function prediction, structure prediction, protein–protein/DNA/RNA interactions, transmembrane regions, secondary structure. A 10-minute power break sits here.
- Quantitative content: 3 capabilities + 4 application domains; 7 letter circles P-R-O-T-E-I-N and 7 task branches; "10 min" power break.
- Figures: full hub-and-spoke infographic with icon panels (p-046); PROTEIN funnel-to-computer schematic with seven protein renderings, function/structure labels in red bold (p-047).

### Protein biology primer: shape, diversity, function, structure levels
- Sources: s-09.md
- Covers: Section card "How AI is learning the rules of life", then proteins as globular macromolecules, three named structures with very different architecture (hemoglobin, Y-shaped antibody, triple-helix collagen), seven body functions (digestive enzymes, DNA/RNA regulation, immune function, muscle contraction and movement, molecular transport, structural support, hormonal coordination), the argument that structure determines function using one misfolded prion against the entire human body, and the four levels of organisation (primary sequence, alpha helix and beta pleated sheet, tertiary folding, quaternary assembly) with explicit carboxyl HO–C(=O) and amine –NH2 termini.
- Quantitative content: "1 misfolded protein"; 4 levels of organisation; 3 named structures; 7 function icons; labels "Hb" and "V"; ~30+ illegible leader lines on the anatomy figure; 2 drawn terminal chemical groups.
- Figures: space-filling four-lobe protein surface (p-050); hemoglobin / antibody / collagen renderings (p-051); navy seven-icon function ring (p-052); "WHO WOULD WIN?" body-versus-prion infographic (p-053); 2×2 "Types of Protein Structures" panel (p-054).

### Protein structure prediction: CASP benchmark, AlphaFold, AlphaFold2
- Sources: s-10.md
- Covers: A repeated structural unit (eight highlighted helices in a barrel/cage assembly) introduces the idea of building structure from repeats. A "Median Free-Modelling Accuracy" bar chart on the GDT scale is built up across three slides: six pre-deep-learning CASP rounds oscillate in a flat band with no sustained improvement, then AlphaFold at CASP13 jumps clear of the band and AlphaFold2 at CASP14 lands near the 100 ceiling. The lecturer's point is two successive step changes, not a smooth trend.
- Quantitative content: GDT scale 0–100 (ticks 0, 20, 40, 60, 80, 100); CASP7 2006 ≈ 34; CASP8 2008 ≈ 41; CASP9 2010 ≈ 34; CASP10 2012 ≈ 30; CASP11 2014 ≈ 30; CASP12 2016 ≈ 41; CASP13 2018 ≈ 57 (AlphaFold, +≈16 over previous best); CASP14 2020 ≈ 87 (AlphaFold2, +≈30 over AlphaFold, ≈13 below ceiling); 8 highlighted helices.
- Figures: barrel/cage protein rendering with 8 yellow helices (p-055); the same GDT bar chart in three states — plain grey (p-056), purple ALPHAFOLD bar added (p-057), purple plus dark-blue ALPHAFOLD 2 bar added (p-058).

### Transformers and attention
- Sources: s-10.md
- Covers: A Transformers: Rise of the Beasts trailer still ("NEW TRAILER") introduces the architecture topic, then "Attention Is All You Need" is shown as a page-one screenshot plus Figure 1, the canonical encoder–decoder stack: input embedding plus positional encoding, N× repeated Multi-Head Attention / Add & Norm / Feed Forward blocks in the encoder, a second attention sub-layer in the decoder receiving keys and values from the encoder, and Linear → Softmax → output probabilities. No equations are printed; the abstract supplies the performance numbers.
- Quantitative content: training time cut from 12 hours on 8 GPUs to 0.5 hours on 8 GPUs; 28.4 BLEU and 41.8 BLEU on WMT 2014 English-to-German; over 2 BLEU better than previous best including ensembles; 41.8 BLEU on WMT 2014 English-to-French after 3.5 days on eight GPUs; "N×" repetition markers.
- Figures: page-1 paper screenshot with author block and abstract (p-060 left); Figure 1 encoder–decoder flowchart with colour-coded sub-layers (p-060 right); full-bleed movie-trailer still (p-059).

## Formulas seen
- One-hot encoding (1.0, 0.0, 0.0) / (0.0, 1.0, 0.0) / (0.0, 0.0, 1.0) for Helix / Sheet / Coil — s-06.md (p-031, p-032 panel b) — turns a categorical feature into a numeric vector with one active component.
- Continuous encoding (0.00, 0.57, 1.00) and pixel RGB encoding (0.96, 0.42, 1.00) — s-06.md (p-031, p-032 panel c) — per-channel intensities in [0, 1] instead of one-hot flags.
- Supervised learning = searching parameter space to minimise an objective function defined by prediction error — s-07.md (p-040, p-041) — the optimisation view of learning, the intended correct poll option.
- AI ⊃ ML ⊃ DL (set containment) — s-05.md (p-027) — nested-set definition of the three fields.
- DNA = a 3-billion-character codebase — s-02.md (p-007) — metaphor for biology as an information-processing problem; the "codebase" is a size, not a computable formula.
- GDT (global distance test) on a 0–100 scale as the median free-modelling accuracy metric — s-10.md (p-056 to p-058) — the y-axis quantity of the CASP chart; no formula is printed.
- Loss versus training time / versus time — s-06.md (p-031, p-032 panels e, f) — the curves are labelled but carry no equation; "Good", "Too low", "Too high" and early-stopping minimum are the only quantitative content.
- Optimisation in continuous space (Z) — s-03.md (p-016b) — latent-space density curves for real vs generated molecules; no formula printed.

## Numbers worth quoting
- 27020 / M06 — DTU course number and module code — s-01.md
- >50 researchers — size of the AI-protein-design group — s-01.md
- 3 billion characters — size of the DNA "codebase" — s-02.md
- 13 years — time to sequence the first human genome — s-02.md
- thousands overnight — genomes now analysable per night with AI — s-02.md
- 64% Great Britain / 21% European Jewish / 8% Europe West / 7% Other — AncestryDNA ethnicity result — s-02.md
- 133,885 compounds (QM9) and 437,829 compounds (SAMPL) — largest MoleculeNet datasets — s-03.md
- 642 compounds (FreeSolv) and 1,128 compounds (ESOL) — smallest regression sets — s-03.md
- 4 predicted properties (ADRB1, ADRB2, CY3A4, GUP1B) from one shared latent representation — s-03.md
- 2-D projection — dimensionality of the network-embedding scatter — s-03.md
- 1.0 / 0.0 one-hot components — categorical encoding — s-06.md
- 0.57 / 0.42 / 0.96 / 1.00 — continuous and RGB channel intensities — s-06.md
- 5 validation folds + 1 held-out test block — k-fold cross-validation split — s-06.md
- 0.4, 0.8, 0.7, 0.3 — recurrent-network outputs for DNA bases A, C, T, C — s-06.md
- 3 input / 4 + 4 hidden / 2 output nodes — multilayer perceptron topology — s-06.md
- 11 algorithms in 4 families under 2 learning paradigms — the biomedical algorithm table — s-06.md
- 5 reasons biology is hard for AI (noisy data, few labels, expensive experiments, high dimensionality, physics constraints) — s-08.md
- 10 tips — deep learning in biology — s-08.md
- 3 capabilities + 4 application domains — AI in Biosciences map — s-08.md
- 7 protein-prediction tasks from PROTEIN embeddings — s-08.md
- 10 min — power break length — s-08.md
- 1 misfolded protein — prion-vs-human-body comparison — s-09.md
- 4 levels of protein organisation (primary, secondary, tertiary, quaternary) — s-09.md
- GDT 0–100 — free-modelling accuracy scale — s-10.md
- ≈34 / 41 / 34 / 30 / 30 / 41 GDT — CASP7–CASP12 (2006–2016), the flat pre-deep-learning band — s-10.md
- ≈57 GDT — AlphaFold, CASP13 2018 — s-10.md
- ≈87 GDT — AlphaFold2, CASP14 2020 — s-10.md
- ≈16 GDT points — AlphaFold over previous best — s-10.md
- ≈30 GDT points — AlphaFold2 over AlphaFold; ≈13 points of headroom to the 100 ceiling — s-10.md
- 12 hours on 8 GPUs → 0.5 hours on 8 GPUs — Transformer training-time reduction — s-10.md
- 28.4 BLEU and 41.8 BLEU — WMT 2014 English-to-German; over 2 BLEU above prior best — s-10.md
- 41.8 BLEU after 3.5 days on eight GPUs — WMT 2014 English-to-French — s-10.md
- 118-309-615 — the Vevox session ID on every poll slide across all batches — s-01.md, s-04.md, s-05.md, s-07.md, s-08.md

## Cross-cutting threads
- Live polling as the lecture's teaching device: nine Vevox questions (session 118-309-615) recur across s-01, s-04, s-05, s-07 and s-08, each usually paired question/results. The audience's wrong answers are used to set up the lecture's thesis — heterogeneity over size, complementarity over noise, nonlinear function approximation over the three distractors.
- The same three numbers keep recurring as placeholders across every poll slide — 0% before voting, ##.##% / ###% after, and a participant badge reading ### / ###.### — so no poll percentage is actually readable anywhere in the module.
- "Data integration becomes machine learning" is the spine of the module: s-03.md moves from a five-level biology chain through a knowledge graph and embedding to prediction; s-06.md then supplies the concrete model families and training mechanics for exactly those tasks.
- Proteins are the running example throughout: from the personal-genomics and SARS-CoV-2 stories (s-02, s-03) to MoleculeNet and the PROTEIN embedding slide (s-03, s-08), then a full biology primer (s-09) and the CASP/AlphaFold result (s-10).
- Data volume versus data heterogeneity: the module opens with "more data than YouTube every second" (s-02.md) and then argues the real problem is integrating heterogeneous multi-scale data (s-04.md) — the same point the lecturer keeps re-making.
- Encoder–decoder thinking recurs in different guises: the VAE's encoder/decoder over latent Z (s-03.md), the autoencoder's encoder/latent/decoder (s-06.md), and the Transformer encoder–decoder stack (s-10.md).
- Overfitting is the running failure story: the underfit/good-fit/overfit panel (s-06.md), the early-stopping panel (s-06.md), the "model learned dataset-specific noise" poll option (s-06.md, s-07.md), and "avoid over-interpretation" as tip 9 (s-08.md).

## Exercise questions seen
- s-01.md — "How is AI/ML currently used in your scientific domain?" (open poll, question and results slides) — AI in biology framing / lecturer intro.
- s-01.md — "How is Bio AI relevant to you and your scientific domain?" (open poll, question and results slides) — AI in biology framing.
- s-04.md — "Modern biology is considered a 'big data' science not only because of dataset size, but because:" (A data faster than storage; B integrating heterogeneous multi-scale data types with different statistical properties; C datasets exceed engineering dataset size; D most data are unstructured images) — why biology is big data.
- s-04.md — "Why does combining genomics, proteomics, and imaging data improve disease modelling?" (A larger datasets always improve accuracy; B different modalities capture complementary biological processes at different scales; C multi-modal datasets reduce measurement noise; D neural networks require at least three input types) — multiomics / multimodality.
- s-04.md and s-05.md — "Compared to engineered systems, biological systems are harder to model primarily because:" (A stochastic interactions across many coupled spatial and temporal scales; B lack of deterministic physical laws; C smaller and less diverse datasets; D engineered systems rarely involve nonlinear dynamics) — why biology is hard for AI.
- s-06.md and s-07.md — "…of poor or new experimental data. Which explanation is most consistent with this observation?" (A optimisation algorithm failed to converge; B the model learned dataset-specific noise and spurious correlations; C training dataset was too large; D architecture lacks sufficient parameters) — overfitting and generalisation.
- s-07.md — "Why are deep neural networks particularly useful for biological datasets such as sequences or structures?" (A approximate complex nonlinear functions without explicit feature engineering; B guarantee generalisation to unseen biological systems; C reduce need for experimental validation; D inherently incorporate physical constraints) — neural networks for biology.
- s-07.md — "From an optimisation perspective, supervised learning can be described as:" (A searching parameter space to minimise an objective function defined by prediction error; B compressing data to reduce computational requirements; C identifying causal mechanisms underlying the data; D selecting the simplest possible model architecture) — supervised learning as optimisation.
- s-07.md and s-08.md — "Why is biology hard for AI?" (title-only poll; results body does not render) — the five reasons in s-08.md.

## Reading gaps
- Every poll percentage in the module is a non-rendered placeholder (##.##% on p-021, p-023, p-037, p-039, p-041; ###% on p-025) and the participant badge is ### / ###.### — no audience numbers exist to quote anywhere (s-04.md, s-05.md, s-07.md).
- The p-024 / p-025 poll (biological systems harder to model) never renders its results, and the slide does not mark the correct option — do not state the audience answer (s-04.md, s-05.md).
- The "Why is biology hard for AI?" results slide body is empty and its quiz content is unrecoverable (s-08.md).
- Three poll question stems are partly hidden behind the top-left red pill: the overfitting question ("…of poor or new experimental data.<br>Whi…"), the deep-networks question ("…hy are deep neural networks particularly use…") and the same on their results slides; the literal string "<br>" is printed as text (s-06.md, s-07.md).
- On the SARS-CoV-2 page the heat-map date tick labels are illegible, the colour-ramp caption unreadable, most dendrogram tip labels below readable size, the author list truncated after "Juan L. Drodi, Daniel G. …", and two accession-style grid captions ("ITC.04012", "C.04012"-like) are low confidence (s-03.md).
- No GDT bar value is printed on the CASP charts — 34, 41, 30, 57 and 87 are all read off gridlines and are approximate (s-10.md).
- The p-036 poll and the "PROTEIN" label `Protein-[Protein|DNA|RNA] interactions` and the prion anatomy labels in p-053 carry uncertainty; the anatomy figure's ~30+ leader-line labels are unreadable and the circular watermark text is illegible (s-08.md, s-09.md).
- p-031 and p-032 are the same slide twice with different footer numbers (31 vs 30) — one is a duplicate page; p-032's number breaks page order (s-06.md).
- The p-029 press-scrum photograph has no caption and cannot be identified; the p-053 "WHO WOULD WIN?" stamp wording is uncertain; the p-050 protein surface has no legend, so the four-lobe colour/subunit mapping is inference (s-05.md, s-09.md).
- Decorative and unreadable background content that a writer must not rely on: chalkboard formulae on p-019 and p-026, molecular renderings on p-008 and p-054's terminal groups (only HO–C(=O) and –NH2 are labelled), the MoleculeNet MoleculeNet node counts, and the p-018 projection axes, which are deliberately unlabelled with no tick values (s-03.md, s-04.md, s-05.md, s-09.md).
- The p-060 Transformer paper screenshot is legible only for the title, author block and abstract; the rest of the paper is not shown and the architecture diagram carries no numeric values (s-10.md).
