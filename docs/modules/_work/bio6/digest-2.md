# BIO6 — survey digest, part 2

## Candidate topics

### The genetic code as a codon lookup table
- Sources: s-11.md
- Covers: A full codon→amino-acid chart rendered as a 4 × 4 grid of cells (16 cells × 4 codons = 64 entries) in RNA letters, tying a gene's nucleotide sequence to the protein it encodes. Codons are grouped by first and second base with the third base varying down each cell, amino acids carry coloured circles, and the three stop codons are set in bold red rather than in a circle. AUG is the only codon printed in blue, marking methionine and the start codon. This slide sets up the "sequence in, structure out" argument for the whole AlphaFold section.
- Quantitative: none (no printed numerals; the 64/61/20 counts are read off the cells)
- Figures: Complete genetic-code table — U/C/A/G headers on three sides, coloured amino-acid circles, bold red STOP text with red separator rules in the (U,A) and (U,G) cells.

### AlphaFold at scale and reading its output
- Sources: s-11.md
- Covers: Two slides make the scale claim and then show where the output lives. The title asserts predicted structures for on the order of 200 million proteins (the slide body is blank in the render). The next slide is a screenshot of an AlphaFold Protein Structure Database entry with a ribbon model coloured by pLDDT confidence and a Predicted Aligned Error matrix below it, and the same structures are reachable from UniProt. The teaching point is that a per-residue confidence score and a pairwise error matrix qualify any structure you use.
- Quantitative: "~200 million proteins"; pLDDT thresholds (> 90, 70–90, 50–70, < 50); PAE axes indexed 1 → N
- Figures: AlphaFold DB entry — 3D viewer with four-colour confidence legend and red/green/blue orientation triad, plus a square green PAE heat map with a dark main diagonal (one coherent domain).

### In-class polls: why folding was hard, what AlphaFold means, what a structure enables, why transformers fit sequences
- Sources: s-11.md, s-12.md
- Covers: A run of live Vevox polling slides (all under session ID 118-309-615) used as knowledge checks, each with a question slide followed by a results slide. They ask why protein structure prediction was historically hard, what AlphaFold's success implies, what a known 3D structure most directly enables, and why transformer architectures suit protein sequences. The lecture's stated answers are that folding is governed by complex non-local atomic interactions over a vast conformational search space, that statistical learning on large structural datasets captures implicit physical constraints, that structures enable rational design of molecules targeting binding interfaces, and that self-attention learns relationships between distant sequence positions. Percentage tallies did not render, so only the intended answers survive.
- Quantitative: none (poll tallies render as "0%" pre-vote and "###%" / "##.##%" post-vote — unreadable)
- Figures: Vevox poll chrome — banner with "Join at: vevox.app", question/results button, four options each with a rounded answer box and a dark-red left bar whose length encodes vote share.

### Generative image AI and the denoising-diffusion idea
- Sources: s-13.md
- Covers: Four slides build the intuition for diffusion models through images. A text prompt ("Person walking through New York") is shown beside a child's-crayon style image, establishing that a generative model produces something sharing none of the prompt's literal content. A machine of nested glowing apertures stands for the denoising pipeline, with a tiny figure inside the largest aperture representing signal recovered from noise. Two uncaptioned synthetic photographs (a woman surfing; an elderly Einstein-like man beside a gold sports car) and a Midjourney gallery show style breadth and anachronistic mash-ups. The key slide shows a cat emerging from RGB static with a predicted noise estimate subtracted at each transition.
- Quantitative: none (step indices 1–4 printed on the denoising chain; no noise magnitude or timestep schedule)
- Figures: Prompt-vs-crayon-image pair; nested-aperture machine; two side-by-side synthetic photographs; Midjourney gallery (a 2×2 block plus a 2×2 block over one wide image of a tree overlaid by a wireframe mesh); the cat denoising chain (5 image tiles, 4 noise tiles, four arrows carrying blue "−" nodes).

### RFdiffusion: coupling structure prediction to generative diffusion
- Sources: s-13.md, s-14.md
- Covers: The flow diagram shows structure prediction (RoseTTAFold) and diffusion coupled: a forward noising process from Gaussian noise through X₁…X₅, a reverse generative process back to X₀, and a single-step update that re-noises the predicted structure for self-conditioning. A second panel branches from one noise start point into four conditioning regimes — unconditional, symmetric oligomers, binder design, motif scaffolding and symmetric scaffolding — showing that one model serves several design tasks. The following slide recasts the same thing as a three-stage story: random noise, iterative denoising guided by RoseTTAFold's protein knowledge, and final assembly into a realistic protein-like structure.
- Quantitative: N(0,1); X₁–X₅, X_T, X_{t-1}; inpaint(X₀, X₀+ε); C₂-symmetric bundle
- Figures: Diffusion-model flow diagram (forward/reverse tiers, RoseTTAFold and RFdiffusion boxes, self-conditioning loop) plus the conditioning-regime branch panel; and a three-panel workflow of disordered sphere cloud → ordered fold → coloured ribbon protein.

### The 2024 Nobel Prize in Chemistry and the rise of de novo protein design
- Sources: s-14.md
- Covers: A hand-drawn portrait triptych introduces the 2024 Chemistry Nobel laureates David Baker, Demis Hassabis and John M. Jumper, split between de novo protein design and protein structure prediction. The next slides ground de novo design in a specific high-profile paper: "De novo design of protein structure and function with RFdiffusion", a Nature open-access article led by Watson, Juergens, Bennett, Trippe and others with Baker as corresponding author, which the slide frames as the event that made de novo design prominent. A full-bleed protein-ribbon montage marks the "real life examples" section that follows.
- Quantitative: 2024 (prize year); Nature 620, 1089–1100 (2023), published 11 July 2023; 49k accesses, 7 citations, 206 Altmetric; issue 7981
- Figures: Ink-and-watercolour laureates triptych over a dark maroon name band; Nature article landing-page screenshot with boxed metric counters beside a black-and-white portrait captioned "David Baker"; decorative rainbow-coloured ribbon montage.

### De novo design accelerating therapeutic discovery
- Sources: s-14.md
- Covers: Two matched-length pipelines put a traditional hybridoma antibody route above a de novo in-silico route below. The upper path runs animal immunization, isolation of plasma cells, fusion with hybridomas, selection and screening, and expansion; the lower path runs antigen sequence or structure, in silico design, in vitro transcription and translation, screening, and protein expression. The headline claim is that the de novo route ("Mimibinder") collapses a six-month hybridoma workflow into one month, roughly a six-fold speed-up in elapsed time. A companion title slide introduces de novo designed proteins that neutralise lethal snake venom toxins.
- Quantitative: 6 months (hybridoma) vs 1 month (Mimibinder), i.e. 6× faster
- Figures: Two stacked workflow panels (mouse immunization, plasma cell, myeloma fusion, multi-well screening, culture flask vs peptide bead chain, laptop showing a designed fold, ribosome with striped mRNA, microplate, expressing cell), each ending in its own timeline arrow; plus a cobra photograph composited over a ribbon-model protein scaffold.

### The global snakebite burden
- Sources: s-15.md
- Covers: A world map with per-region callout boxes shows that snakebite envenoming and deaths are global but very unevenly distributed. Each box gives a per-year range of envenomings and of deaths; Asia alone accounts for the largest share of both, with Africa & Middle East next, while Europe and United States & Canada carry far lower death tolls. This slide motivates why a fast, cheap, portable antitoxin matters, and it is the reason the de novo binder work is worth a therapeutic narrative.
- Quantitative: 1.8–2.7 million envenomings and 81,000–138,000 deaths per year globally; Asia 1.2–2.0 million and 57,000–100,000; Africa & Middle East 453,000–580,000 and 20,000–32,000; Latin America & Caribbean 137,000–150,000 and 3,400–5,000; Europe 8,000–9,800 and 30–128; US & Canada 3,800–6,500 and 7–15; Oceania 3,000–55,000 and 260–520
- Figures: Equirectangular world map in blue/teal with six blue anchor dots joined by leader lines to white rounded callout boxes (plus an Arctic box with two northward leader lines).

### De novo binders against snake venom toxins
- Sources: s-14.md, s-15.md
- Covers: A four-panel scheme shows how the design was applied to snake 3-finger toxins: a scaffold zoomed onto the toxin, the toxin docked on a lipid bilayer, redesign of a binder against the α-cysteine of the acetylcholine receptor, and an iterative design/refinement cycle. The mouse experiment is the payoff: the SHRT binder gives 100 % survival in every treated condition, while the LNG binder only stays at 100 % for the early-treated 1:10 groups and drops to 60 % and 80 % with later treatment at 1:5. The section closes on a photograph of Baker's Nobel lecture with the projected "Toxin" vs "Toxin + Design" survival chart.
- Quantitative: survival axis 0–100 %; SHRT 100 % in all four treated groups; LNG 100/100/60/80 %; toxin:binder ratios 1:10 and 1:5; "Toxin + Design" bar printed 100 % (Toxin bar value illegible)
- Figures: Four-panel toxin scheme (scaffold-to-toxin zoom, bilayer docking, AchR/scFv-NAR binder design with atomic insets, iterative refinement chain) plus Baker and Susana Vazquez Torres portraits; grouped survival bar chart with blue SHRT and purple LNG bars, rotated group labels C, CT, (+30 min), (+15 min), (+30 min), (+15 min) and ratio brackets; Nobel lecture hall photograph with the projected chart.

### Why antibodies cannot reach intracellular antigens
- Sources: s-15.md, s-16.md
- Covers: A schematic contrasts surface antigens (CD19, BCMA, HER2) with intracellular ones (neoantigens such as KRAS, p53 and BRCA2 mutations, and shared antigens such as NY-ESO-1, MAGE-A4, Gp100) sitting behind a barrier antibodies cannot cross, with the prompt "How do we target intracellular antigens with the immune system?" answered by TCRs. The following slide gives the biology: cytosolic proteins are cleaved into peptides, loaded onto pMHC in the APC cytosol, delivered to the surface and recognised by a CD8 T cell whose TCR sees the peptide only in the context of MHC — which is exactly why TCRs are hard to engineer for specificity and affinity.
- Quantitative: none (only protein/antigen names; the right-hand label prints as "TCRsI")
- Figures: Landscape diagram with surface peaks above a red dashed line and submerged antigen peaks below; and a pMHC presentation schematic (T-cell membrane with TCR and CD8, APC membrane with pMHC, cytosolic protein → ~6 peptides → vesicle loading → surface pMHC).

### Designing pMHC binders and arming T cells against cancer
- Sources: s-15.md, s-16.md
- Covers: The strand starts with a rendering of a magenta T cell with filopodia contacting blue-grey tumour cells, then the NY1 library: 44 minibinders designed against the NY-ESO-1 epitope SLLMWITQC presented by HLA-A*02:01, with the binder–pMHC complex solved crystallographically as PDB 2bnr and aimed at breast, ovarian, skin and lung cancers. NY1-B04 CAR T cells (CD8α – CD28 – CD3ζ) are then shown engaging NY-ESO⁺ A375 melanoma cells. Live-imaging micrographs compare NY1-B04 CAR T cells with untransduced controls at 1:1 ratio, and the confluence time course shows control tumours growing to roughly four times their starting area while CAR-T-treated cultures stay flat and then decline.
- Quantitative: 44 minibinders; epitope SLLMWITQC; HLA-A*02:01; PDB 2bnr; 1:1 and 0.5:1 effector:target ratios; 100 μm scale bar; field 1.48 × 0.65 mm (0.57 mm²); 200 s time stamp; confluence 0–500 % over 0–80 h (data to ≈66 h), UTD ≈375 % (1:1) and ≈420 % (0.5:1) vs NY1-B04*BIKE ≈55–65 % from a 100 % baseline
- Figures: T-cell/tumour rendering with Hadrup and Johansson portraits; pMHC top view and docked binder with the red "190 Å" value (clipped); four cancer-type icons; IMPAC-T cell with stacked CAR domains next to a stellate A375 cluster; two side-by-side phase-contrast + fluorescence micrographs; four-series confluence line chart with error bars and "*"/"**" significance bars.

### The closed-loop generative pipeline for binder design
- Sources: s-16.md
- Covers: A single left-to-right pipeline with feedback arrows shows pMHC target → backbone generation (RFdiffusion) → sequence design (ProteinMPNN) → computational filtering (AF2) → hit designs → lab testing → diversification, which splits into sequence diversification (MPNN) and partial diffusion (RFdiffusion) and feeds back into the design and filtering columns. The named control knobs are hotspots, sequence temperature and diffusion timesteps, with IpAE and pLDDT as the AF2-filtering metrics. The point is that the design cycle is closed and instrumented rather than a single forward prediction.
- Quantitative: none (the pipeline prints tool names and knob labels only)
- Figures: Pipeline diagram with a hotspot-covered pMHC, helical bundles with coloured surface patches, an AF2 heat-map matrix plus scatter plot, and two long feedback arrows returning into the design and filtering stages.

### DTU's industry-facing collaboration projects
- Sources: s-17.md
- Covers: Six project slides in a uniform format — DTU red header and footer, a partner logo, a large image and a speaker block with names and affiliations. They cover a migraine treatment project (a glowing trigeminal network centred on the temple, with the Danish Headache Centre), de novo bio-weapon defense with Robert Koch Institute, ESPI and Fraunhofer around a bilobal target protein, intra-cellular delivery of a therapeutic construct, cell differentiation via BMP signalling through BMPR-I/BMPR-II with Gremlin-1 sequestration and its inhibitor, and Novonesis work on detergent pods and cheese maturation. The differentiation slide is the only one with real mechanistic content.
- Quantitative: none (the only numerals are the Roman numerals in BMPR-I and BMPR-II)
- Figures: Glowing head-and-temple neural render; two-domain protein with a translucent surface envelope and Robert Koch Institute / Fraunhofer logos; cell render with a magenta nucleus beside a yellow-and-grey two-module construct with a long disordered tail; BMP/BMPR membrane scheme with four outcome arrows plus a Gremlin-1 binding/inhibition scheme; gel-pod product photo; cheese still-life with a blue-veined wedge, waxed wheel with honey dipper, Swiss-type holes, bloomy-rind blocks, crackers and walnuts.

### DNA as a language: genome scale and the cell
- Sources: s-18.md
- Covers: A full-bleed double-helix photograph opens the DNA section. The next slide frames the genome as code — three billion letters, of which only about 2 % encodes proteins while the rest controls when and where genes are active, and experimental interpretation is hard. It also locates DNA in the cell: linear nuclear DNA inside a nucleus with a nucleolus and chromatin, plus separate closed-loop mitochondrial DNA. A human karyotype (22 autosomal pairs plus X and Y) shows the physical carriers of that code.
- Quantitative: 3 billion letters; ~2 % protein-coding; 22 autosomal pairs + X and Y (24 pairs, numbered 1–22 plus X, Y)
- Figures: Karyotype card of paired teal chromosome bars captioned "Shown here are human chromosomes"; teal-and-orange nuclear double helix entering a translucent cell with labelled nucleus, nucleolus and mitochondria; closed-loop mitochondrial DNA figure-eight on a pale ellipse.

### AlphaGenome: reading regulatory DNA
- Sources: s-18.md
- Covers: A slide states what AlphaGenome does — predicts gene expression from DNA, interprets disease-causing mutations, identifies regulatory elements, accelerates synthetic biology — with the framing quote that if AlphaFold solves protein physics, AlphaGenome helps decode biological operating systems. A newspaper screenshot (headline "AI model from Google's DeepMind reads recipe for life in DNA", byline James Gallagher) and a purple-magenta Google DeepMind release card carry the announcement. No accuracy, benchmark or scale numbers are printed anywhere on these slides.
- Quantitative: 28 January 2026 (news date only)
- Figures: Bullet list of the four capabilities with the quoted statement beneath; newspaper screenshot with a blue DNA-helix image band; full-screen gradient release card with a chrome ribbon microphone and "RELEASED / ALPHAGENOME".

### From domain structure to sequence: contact maps, trRosetta and design constraints
- Sources: s-18.md
- Covers: A left panel shows three protein domains as ribbon cartoons with beta-sheet residue maps: SH3 and OB as two-strand sheets with interleaved (non-sequential) residue numbering, and b5 as a single long strand numbered sequentially to 60. Each domain carries a printed count constraint of the form S = 8 with a given n. The right panel sketches a design-to-sequence workflow — saturation mutagenesis minimising cross-entropy and a handedness objective maximising KL divergence, each with a probability-versus-geometry plot, feeding checkerboard contact matrices, then trRosetta, then a sequence.
- Quantitative: S = 8 (n = 6) for SH3, S = 8 (n = 5) for OB, S = 8 (n = 5) for b5; b5 residues 1–60; SH3 numbering ~2–~43, OB ~3–~42; printed sequence "RIELKGIDFKEDGN…"
- Figures: Three domain cartoons with N/C labels, "N-term cap" marks, sheet schematics and numbered residue circles; two small Prob.-vs-Geometry distribution plots; greyscale and orange checkerboard contact maps; trRosetta network icon; Sequence node.

### Quantum computing for biology: platforms, investment and the pharma case
- Sources: s-18.md, s-19.md
- Covers: A Danish announcement card ("build the world's most powerful quantum computer by 2026") and the QuNorth initiative (EIFO and the Novo Nordisk Foundation) establish the national and industrial investment context. A seven-column table then compares superconducting, photonic, cold-atom, trapped-ion, silicon quantum-dot, NV-centre and topological platforms on qubit count, coherence time, gate fidelity, gate time, scalability, pros and cons, each with hardware imagery and company logos. The next slide argues the pharma case in three blocks — applications (molecular simulation, drug discovery, protein folding, clinical-trial optimisation, AI drug repurposing), limitations (hardware constraints, scalability and cost, algorithmic maturity, talent gap) and future prospects (quantum-AI hybrids, quantum cloud, personalised medicine, sustainable R&D).
- Quantitative: >1000 qubits (superconducting, cold atoms); > 10 mins trapped-ion coherence; 99.999 % NV single-qubit fidelity; 10–100 ns superconducting gate time; 2026 target year
- Figures: Social-media carousel card with a circular inset of golden stacked quantum hardware; QuNorth sponsor banner; the full 7-column platform comparison table (source: Applied Materials, industry data); three-box applications/limitations/future-prospects infographic around a laptop showing an atom.

### Hybrid quantum-classical generative design of MHC peptides
- Sources: s-19.md
- Covers: The group's own work and a bioRxiv preprint are shown together: a hybrid quantum-classical generative pipeline that designs MHC-binding peptides. Curated ligand data feed a quantum interferometer simulation (with phase plates θ1–θ4 and nodes O2–O4) contrasted against a classical Gaussian/Bernoulli baseline, then a conditional VAE (TENT-VAE) generator/discriminator produces peptides, which are filtered in silico and taken forward to wet-lab testing. The associated Nature Biotechnology cover story is on designing KRAS inhibitors with quantum computing.
- Quantitative: 106,970 ligands; 126 HLA-1 molecules; 9-mer peptides one-hot encoded; 1000 peptides generated; top-20 taken to ELISA; NetMHCpan 4.2; Nature Biotechnology vol 43 issue 12 (Dec 2025); bioRxiv (2026): 2026-07
- Figures: Four-panel (a–d) pipeline figure with a teal 3D histogram of the quantum distribution against a smooth Gaussian curve, detector bit columns, a board labelled "M. GRAPH"; Nature Biotechnology cover image with the "Designing: KRAS inhibitors with quantum computing" cover-line.

### The future of bioengineering, ethics and learning objectives
- Sources: s-19.md, s-20.md
- Covers: The closing slides look outward. A robot arm working at a chalkboard of algebra introduces four outputs for the next decade — AI-designed drugs, personalised medicine, digital cell twins and autonomous labs. An ethics discussion is opened with a GOOD/BAD two-arrow image (question slide then results slide, no tallies shown), and answered by a 2×2 of four peer risks: AI-designed pathogens, data privacy, bias in medical AI and accessibility. The module then states two learning objectives — understanding what data biology can supply for computational approaches, and describing and analysing how computational and machine-learning approaches apply to biology — and closes on the module title slide identifying the module, course, teacher and contact.
- Quantitative: "Next 10 Years"; course 27020; module "BIO: M06"; contact tpaje@dtu.dk; 4 ethical topics; 2 learning objectives
- Figures: Industrial robot arm reaching into a chalkboard (with decorative maths, a 3D cube, a cyan molecular lattice and a small decaying-curve plot labelled log.y/log.x); man facing a grey wall with chalk GOOD and BAD arrows; four green rounded tiles on a mint diamond backdrop; luminous DNA-helix mesh illustration; module title card with a node-and-edge network backdrop.

## Formulas seen
- Codon → amino acid mapping (64 codons → 20 amino acids + 3 STOP) — s-11.md p-061 — turns an mRNA sequence into a protein sequence.
- pLDDT > 90 / 70 < pLDDT ≤ 90 / 50 < pLDDT ≤ 70 / pLDDT < 50 — s-11.md p-063 — confidence bands that colour the AlphaFold 3D viewer.
- N(0,1) — s-13.md p-078 — the Gaussian noise prior from which the RFdiffusion forward noising process starts.
- X₁ → X₂ → … → X₅ (forward noising), X_T → … → X₀ (reverse generative), and the single step X_{t-1} → RF → X₀ → inpaint(X₀, X₀+ε) → X_{t-1} — s-13.md p-078 — the diffusion chain and its self-conditioning re-noising of the prediction.
- Survival (%) = mice surviving / mice dosed × 100 (read off the axis, not printed), at 1:10 and 1:5 toxin:binder — s-15.md p-087 — outcome measure and dosing ratios of the antitoxin binder mouse experiment.
- A375 Area Confluence normalised to D0 (%) = 100 % at t = 0 h — s-16.md p-096 — normalisation used in the CAR-T killing time course.
- S = 8 (n = 6) for SH3; S = 8 (n = 5) for OB; S = 8 (n = 5) for b5 — s-18.md p-107 — printed count constraints on domain topology.
- (Min CE) and (Max KL div.) objectives over a Prob.-versus-Geometry axis — s-18.md p-107 — the two losses feeding the contact-map prediction in the design-to-sequence workflow.
- 9-mer one-hot encoding — s-19.md p-111 — how peptides are represented for the hybrid quantum-classical model.
- f(x) = ax + b; X² − aX = S = 5; X² − 4X = 5; R(B*C) = 22 / 68 / 64 — s-19.md p-112 — decorative chalkboard maths on the "future engineers" illustration, not lecture content.

## Numbers worth quoting
- ~200 million proteins — AlphaFold-predicted structures claimed in the title slide — s-11.md (p-062).
- 64 codons, of which 3 are STOP and 61 encode 20 amino acids — read off the genetic-code table — s-11.md (p-061).
- 4 × 4 = 16 cells — dimensions of the genetic-code table — s-11.md (p-061).
- 1.8–2.7 million envenomings and 81,000–138,000 deaths per year — global snakebite burden — s-15.md (p-085).
- 1.2–2.0 million envenomings and 57,000–100,000 deaths per year — Asia — s-15.md (p-085).
- 453,000–580,000 envenomings and 20,000–32,000 deaths per year — Africa & Middle East — s-15.md (p-085).
- 137,000–150,000 envenomings and 3,400–5,000 deaths per year — Latin America & Caribbean — s-15.md (p-085).
- 8,000–9,800 envenomings and 30–128 deaths per year — Europe — s-15.md (p-085); 3,800–6,500 envenomings and 7–15 deaths per year — United States & Canada — s-15.md (p-085); 3,000–55,000 envenomings and 260–520 deaths per year — Oceania — s-15.md (p-085).
- 100 % survival — SHRT binder in all four treated groups — s-15.md (p-087).
- 100 / 100 / 60 / 80 % — LNG binder survival across the four treated groups — s-15.md (p-087).
- 1:10 and 1:5 toxin:binder — dosing ratios bracketing the mouse groups — s-15.md (p-087).
- 100 % — the "Toxin + Design" bar on the Nobel lecture slide; the "Toxin" bar value is illegible — s-15.md (p-088).
- 6 months vs 1 month (6× speed-up) — hybridoma antibody discovery vs Mimibinder discovery — s-14.md (p-083).
- Nature 620, 1089–1100 (2023), published 11 July 2023 — the RFdiffusion paper — s-14.md (p-082).
- 49k accesses, 7 citations, 206 Altmetric — citation counters on the RFdiffusion Nature page — s-14.md (p-082).
- 2024 — the year of the Chemistry Nobel Prize shared by Baker, Hassabis and Jumper — s-14.md (p-080).
- 44 minibinders — size of the NY1 library — s-16.md (p-093).
- SLLMWITQC and HLA-A*02:01 — the NY-ESO-1 epitope peptide and its presenting allele — s-16.md (p-093).
- 2bnr — PDB ID of the designed-binder/pMHC crystal structure — s-16.md (p-093).
- 1:1 and 0.5:1 — effector-to-target ratios in the CAR-T experiments — s-16.md (p-095, p-096).
- 100 μm scale bar; 1.48 × 0.65 mm (0.57 mm²) field; 200 s time stamp — the live-imaging micrographs — s-16.md (p-095).
- ≈375 % (UTD 1:1) and ≈420 % (UTD 0.5:1) vs ≈55–65 % (NY1-B04*BIKE) at ~66 h from a 100 % baseline — A375 confluence — s-16.md (p-096).
- 3 billion letters and ~2 % protein-coding — the human genome as code — s-18.md (p-104); 22 autosomal pairs + X and Y — the karyotype — s-18.md (p-104).
- 28 January 2026 — the AlphaGenome news date — s-18.md (p-105).
- S = 8 (n = 6 / 5 / 5); b5 residues 1–60 — domain count constraints and residue numbering — s-18.md (p-107).
- 2026 — the target year for Denmark's quantum computer — s-18.md (p-108).
- >1000 qubits (superconducting, cold atoms); > 10 mins trapped-ion coherence; 99.999 % NV single-qubit fidelity; 10–100 ns superconducting gate time — platform comparison — s-19.md (p-109).
- 106,970 ligands and 126 HLA-1 molecules; 1000 peptides generated; top-20 taken to ELISA; NetMHCpan 4.2 — the hybrid quantum-classical peptide design pipeline — s-19.md (p-111).
- Next 10 Years — the horizon for AI-designed drugs, personalised medicine, digital cell twins and autonomous labs — s-19.md (p-112).
- 27020 and BIO: M06 — DTU course and module identifiers; tpaje@dtu.dk — module contact — s-20.md (p-117).

## Cross-cutting threads
- Live audience polling is a structural device: nearly every question in s-11.md, s-12.md and s-19.md is a Vevox poll rendered as a question slide plus a results slide, all under session ID 118-309-615, and the vote percentages never rendered.
- Sequence → structure → design is the module's spine. The codon table (s-11.md) sets up sequence as code, AlphaFold supplies structure, and every later section turns structure into a designed molecule.
- Diffusion is the unifying engine across domains: image generation denoises noise in s-13.md, RFdiffusion denoises noise into protein structures, and the peptide pipeline in s-19.md generates candidates before filtering.
- Design replaces screening: the traditional hybridoma route (screens mice for six months) is set against in-silico design (one month), and the same pattern repeats in the closed-loop binder pipeline of s-16.md.
- Real-world therapeutics are the proof-of-concept thread — venom antitoxins and CAR-T against melanoma — carrying the AI story out of the benchmark and into animals.
- The Nobel Prize 2024 framing (Baker, Hassabis, Jumper) links the structure-prediction story to the de novo design story and recurs at the snakebite section's climax in s-15.md.
- Every applied section is presented as a collaboration: partner logos and named speakers with affiliations recur from s-14.md (Nature, DTU) through s-17.md (Novonesis, Novo Nordisk, Fraunhofer, Robert Koch Institute, ESPI) to s-19.md (QuNorth, EIFO, Novo Nordisk Foundation).
- The capability slides are repeatedly paired with a responsibility slide: de novo bio-weapon defense (s-17.md), the ethics poll and the four societal risks (s-19.md, s-20.md).

## Exercise questions seen
- s-11.md (p-064 question, p-065 results) — "Protein structure prediction was historically challenging primarily because:" — A) Experimental structures were not high enough resolution; B) Folding is governed by complex non-local atomic interactions that create a vast conformational search space; C) Proteins constantly change structure in solution; D) Amino acid sequences do not contain sufficient information to determine structure — topic: why folding was hard / AlphaFold.
- s-11.md (p-066 question) and s-12.md (p-067 results) — "AlphaFold's success suggests that:" — A) Physics-based simulations are no longer useful for molecular biology; B) Statistical learning from large structural datasets can capture implicit physical constraints; C) Protein folding is simpler than previously believed; D) Protein structures are determined primarily by local amino acid interactions — topic: what AlphaFold's success implies.
- s-12.md (p-068 question, p-069 results) — "Knowing a protein's 3D structure most directly enables:" — A) Rational design of molecules targeting specific binding interfaces; B) Accurate prediction of gene regulatory networks; C) Identification of all disease-causing mutations; D) Elimination of experimental assays — topic: structure to rational design.
- s-12.md (p-070 question, p-071 results) — "Transformer architectures are well-suited to protein sequences because they:" — A) Reduce computational complexity by shortening sequences; B) Learn contextual relationships between distant sequence positions; C) Encode thermodynamic folding rules explicitly; D) Require fewer parameters than recurrent networks — topic: transformers for protein sequences.
- s-19.md (p-113 question, p-114 results) — "What ethical challenges does AI in Bio pose?" — an open audience discussion with no options printed and no tallies shown (GOOD/BAD arrows) — topic: ethics and societal challenges.

## Reading gaps
- s-11.md p-062: the slide body is entirely blank; only the title's "~200 million proteins" claim survives, and any accompanying graphic is unrecoverable.
- s-11.md p-063: the AlphaFold DB screenshot is heavily downscaled — PAE axis tick numbers and the residue range N are not legible, and the Caveat paragraph is quoted verbatim with its grammatical slips.
- s-11.md p-065 and s-12.md p-067, p-069, p-071: every vote percentage renders as "###%" or "##.##%"; the audience's choice on each poll cannot be read, so only the lecturer's stated intent is usable.
- s-11.md p-064 and p-066: both polls show 0 % on all options (no votes cast), so neither slide records an answer key.
- s-12.md p-072: the section-divider protein rendering has no residue labels, chain IDs or scale bar, so the depicted protein is not identifiable.
- s-13.md p-075: untitled and uncaptioned, its pairing with Midjourney inferred from image content alone; p-077 gives no noise magnitude, timestep schedule or noise level — only the step indices 1–4.
- s-13.md p-078: the slide reproduces a published Nature Methods figure, but the original's quantitative axes (training loss vs step) are absent from the slide as printed.
- s-14.md p-083: the DNA nucleotide characters in the antigen box are not legible; the equal-width timeline bars are a visual analogy, so 6× is implied, not printed.
- s-15.md p-085: only the global callout has a printed heading; the leader-line-to-dot mapping of each regional box is not precisely locatable.
- s-15.md p-087: sample sizes, toxin doses and the meaning of the "C" and "CT" group labels are not printed; the 60 and 80 values sit on axis ticks.
- s-15.md p-088: the "Toxin" bar value is not legible and the author surname in the on-screen left footer credit is cut off; p-090: the right-hand structure's label prints as "TCRsI", the intended label being TCRs / T-cell receptors.
- s-16.md p-093: the red "190 Å" at the bottom edge is clipped by the slide boundary and what it measures is not stated.
- s-16.md p-095 and p-096: the footer author string is garbled (legible tokens only "Khy Jonansen", "SR Headrup", "TP Jenkins", "(2025) Science"); error-bar magnitudes and the p-values behind "*" and "**" are not given.
- s-17.md p-097, p-098, p-100: affiliation lines are clipped by the footer bar or overlapping portraits; the bio-weapon target protein is unlabelled; the delivery direction in p-099 is inferred from layout, not printed.
- s-18.md p-107: residue numerals in the SH3 and OB schematics are only partly legible, the headings "Saturation mutagenesis", "Handedness" and "Backgrou[nd]" are clipped, and text behind the white overlay title is unreadable.
- s-18.md p-105: the embedded newspaper screenshot carries no metrics — no accuracy, benchmark or dataset numbers are printed on the AlphaGenome slides.
- s-19.md p-109: the Topological column's fidelity cell is empty and its qubit/coherence/gate-time cells read n/a; the Si Quantum Dots second company wordmark is illegible.
- s-19.md p-111: the multiplier printed under the ligand count reads "-77X unique ligands" and is ambiguous at this resolution — quote it as printed rather than inferring a value; p-112: several columns of small chalk numerals (e.g. "126 = 8ay", "2x = 2y - 3z") and the "M. GRAPH" plot ticks are only partly legible, and the maths is decorative.
- s-20.md: the source batch file holds only three pages (p-115, p-116, p-117), not six, and no slide numbers are printed on them.
