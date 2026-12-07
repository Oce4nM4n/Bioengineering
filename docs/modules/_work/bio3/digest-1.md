# BIO3 — survey digest, part 1

Covers notes s-01.md … s-07.md (lecture slides 1–42, batches 01–07). Later batches (s-08 … s-13, including the exercise sheets) are digested elsewhere.

## Candidate topics

### Course orientation, admin and BIO2 recap (low priority)
- Sources: s-01.md
- Covers: Administrative identity of the module (course 27020, module "BIO 3", Autumn 2026) plus group-formation deadlines and the Vevox session code. The BIO2 recap re-states the central dogma, tight regulation of gene expression, and genome sequencing/editing; the contents slide gives the six-part running order and the learning objectives list the three aims (roles of proteins, how they are made and engineered, physical principles of folding/assembly).
- Quantitative content: course number 27020; sign-up deadline Wednesday Feb 8 12h; groups of 2 forming groups of 6 spanning ≥3 study lines; topic decision by Monday Feb 15 2026; Vevox session ID 144-181-106; six lecture topics.
- Figures: ribbon rendering of the hemoglobin tetramer (alternating red/blue chains) on the title slide; QR code for the Vevox session.

### Proteins as versatile nanoscale machines
- Sources: s-01.md, s-04.md
- Covers: Protein gallery (potassium channel, transporter-like and tetrameric structures) and the three-panel mechanism of membrane transport: charge separation across a bilayer becomes induced dipoles, conformational change is measured by voltage clamp, and a conducting state results; channels are selective and can be passive or active, and pumps are ATP-driven. Later slides extend the machine picture to rotary motors and transistors.
- Quantitative content: none on p-06 (no printed values).
- Figures: p-06 group A structure gallery (only the green "Potassium channel" is captioned; two upper structures unlabelled), group B bilayer mechanism diagram (three panels with a partly illegible text box at top right), group C large hemoglobin tetramer rendering credited to the Protein Data Bank.

### The protein folding problem: Anfinsen, Levinthal and the folding funnel
- Sources: s-02.md
- Covers: Anfinsen's dogma (sequence determines native structure) and Levinthal's paradox, resolved by a funnel-shaped free-energy landscape in which the native state sits at the bottom of a narrow basin. The slides show a 2-D funnel cross-section, a smooth 3-D cone, and an irregular rugged landscape to argue that the surface is not flat.
- Quantitative content: 100 aa chain with 3 states per residue; 1 ns to explore a protein's states; more than 10^25 years to explore all states; Anfinsen 1916–1995; Nobel Prize in Chemistry 1972.
- Figures: portrait of Anfinsen; Anfinsen's dogma schematic (folded ↔ unfolded, tiny structure labels illegible); three-panel funnel figure with caption "The free energy landscape is not flat, but funnel-like".

### Why proteins fold: competing forces and marginal stability
- Sources: s-02.md
- Covers: The energetic competition that drives folding — hydrophobic effect, hydrogen bonding, chain entropy, plus ionic, salt-bridge, van der Waals and aromatic interactions — which nearly cancels, leaving proteins only marginally stable. A single H-bond contributes little and the folded and denatured states differ by only about two H-bonds, while folding pays an entropic penalty of roughly 100 k_B.
- Quantitative content: `S = k_B ln(3^n) = n k_B ln(3) ≈ 100 k_B ln(3)`; `ΔS ≈ -100 k_B ≈ -200 kJ/mol`; one H-bond worth no ca. 20–25 kJ/mol; folded vs denatured H-bond count differs by ca. 2 bonds; example 100 aa with 3 conformations per residue.
- Figures: hydrophobic solvation images (speckled field + molecular rendering), hydrogen-bond network drawing with the 20–25 kJ/mol caption, green fluorescence micrograph of a flexible chain with the entropic-penalty equations.

### Entropic elasticity of disordered polymer chains
- Sources: s-02.md
- Covers: Derivation of rubber-like elasticity from random-coil end-to-end vector statistics, showing that force is needed to stretch a disordered chain purely because of entropy loss. Ends with the radial end-to-end distance distribution and the Boltzmann entropy of a given extension.
- Quantitative content: `σ² = ⟨R²⟩ − ⟨R⟩² = 1/3 N b²`; `⟨R⟩ = N b = L l`; `√⟨R²⟩ = √N l = √T l`; `(f) = dF/dx = k_B T d²R/dR`; `⟨f⟩ = − (k_B T / N b²) R`; `P(R) = (3 / 2π N b²)^{3/2} e^{−3R²/2Nb²}`; `S(R⃗) = k_B ln(P(R⃗)) + C_α`; segments must decorrelate to 1/e² to behave independently.
- Figures: cubic spring-lattice model of elasticity; disordered chain with F⃗ and R⃗ arrows; force–extension curve fluctuating about a downward-sloping dashed envelope (horizontal axis label illegible).

### HP lattice model and the NP-complete folding search
- Sources: s-02.md
- Covers: Ken Dill's 1985 HP (hydrophobic/polar) model on a 2-D square lattice, used to show that conformational search and the number of sequences with a unique ground state scale exponentially and that the problem is NP complete. Gives the hands-on link to the exercise on calculating unique HP folding.
- Quantitative content: HP model introduced 1985; ~2% of all HP sequences with 32 beads have a unique ground state; log–log axes 1.00E-01…1.00E-05 (vertical) and 1.00E+00…1.00E+03 (horizontal); "NP complete".
- Figures: HP chain on a square lattice (H green, P pink) with the red Exercise 5 callout overlaid; small lattice diagram of highlighted conformations; log–log plot of number of native vs stable sequences with approximate legend.

### Intrinsically disordered proteins (IDPs)
- Sources: s-02.md, s-03.md
- Covers: IDPs are regions with no well-defined structure that still signal, regulate and bind many partners, folding on binding by induced fit or conformational selection. The phase-separation slide adds that IDR plus coiled-coil-domain proteins act as a recruitment hub for many partners.
- Quantitative content: up to 50% of eukaryotic proteins contain regions that do not adopt a well-defined structure; citations Figures et al. PNAS 2014, 111, 43 and Tesei et al. Nature 2024 (online 3.1.2024); histogram axis 0–5.
- Figures: IDP domain-architecture ribbon with legend (core / folding region / linker / disordered segment) and labels "conformational selection", "induced fit"; binding-mode cartoon; three small IDP data panels (the middle panel's axes illegible).

### Solubility, misfolding, aggregation and the "edge of solvability"
- Sources: s-02.md, s-03.md
- Covers: Protein solubility as a fundamental biological constraint framed by the "edge of solvability" hypothesis, with loss of solubility linked to disease. Shows that monomers and aggregates interconvert through hydrophobic, dipole-dipole, charge, S-S bond and H-bond contacts, and introduces the Curling Method as a way to detect unstable conformations by aggregation, birefringence and sedimentation.
- Quantitative content: none printed on p-12 (plot ticks illegible); citation "Modified with permission from Nature Rev Mol Cell Bio (2013)"; Curling et al., Biochemistry 2018.
- Figures: edge-of-solvability plot (functional protein vs aggregation regions across a sloping boundary); self-association network with interaction list; row of clinical photographs (lens/eye/tissue); Curling Method assay schematic (cuvette → unstable conformation → aggregation/birefringence/sedimentation).

### Protein aggregation diseases (the misfolding table)
- Sources: s-03.md
- Covers: A taxonomy of aggregation diseases grouped by aggregating protein, polypeptide length and whether the protein is intrinsically disordered or β-sheet rich, spanning neurodegeneration and systemic amyloidoses. Polypeptide lengths range from the 30-residue ABri/ADan peptide to 3487-residue huntingtin.
- Quantitative content: Huntingtin 314–3487; Amyloid-β 39–42; α-synuclein 140; transthyretin 147; lysozyme 129; apolipoprotein A-I 167; ABri/ADan 30; prion protein 253 residues.
- Figures: one large four-column table (Disease / Aggregating protein or peptide / Polypeptide length / Structure of protein or peptide) with cream banding and a bold sub-header "Non-amyloidogenic systemic amyloidoses"; three rows and several structure cells are illegible.

### Sickle cell disease: one substitution, polymerisation, sickling
- Sources: s-03.md
- Covers: A single amino-acid substitution in β-globin (glutamate → valine) creates HbS, which polymerises into long fibres under deoxygenated conditions and deforms red cells into sickles. Presented as the clearest single-mutation example of a structural disease.
- Quantitative content: none printed (no legible axis ticks or scale-bar lengths); credit "Eaton and Burn, Blood 2017".
- Figures: panels A–E: deoxy-HbS fibre micrographs, sickled and biconcave cells, haemoglobin-tetramer sphere schematic pointing to a sickle cell, a sigmoid-vs-flat curve comparison, a drawn time course of sickling, and a bright-field field of crescent cells.

### Liquid–liquid phase separation and membraneless organelles
- Sources: s-03.md
- Covers: Proteins spontaneously phase-separate into dense liquid droplets in dilute solution, and the high concentration inside droplets can drive irreversible aggregation, in particular amyloid fibril formation. Separation is favoured by positive protein–protein over protein–solvent interaction (positive T) and is the basis of membraneless organelles; IDR + CCD proteins act as recruitment hubs.
- Quantitative content: state labels 1 and 2, parameter T, network legend 1–5; citations Reed et al., Cell 2015, 162, 1406, 1417 and Brangwynne et al., Nat. Phys. 2019.
- Figures: maturation schematic (nuclear → centrosome → liquid droplets → abnormal liquid-solid transitions → solid aggregates); droplet/aggregate/fibril image rows A–E with a phase/solvent colour scale; binodal phase diagram with nested colour regions; hub-and-spoke network of IDR/CCD recruitment.

### Allostery, cooperativity and the Bohr effect
- Sources: s-04.md, s-05.md
- Covers: Haemoglobin's tetrameric, cooperative oxygen binding versus myoglobin's single chain without cooperativity, and the pH dependence of binding (Bohr effect), framed by Monod as the "second secret of life". The Bohr shift is presented as physiologically sensible: low pH in working muscle means more oxygen is delivered.
- Quantitative content: α curve at pH 7.5 and σ curve at pH 6.8; Nobel Prize in Physiology/Medicine 1965 (Monod); cited structure PDB 1IGT; live-poll results 80.0% on each of the four options (option 2 formatted as the intended answer).
- Figures: hemoglobin tetramer and myoglobin ribbon renderings; cooperative-binding graph with overlapping sigmoid curves and shaded high-affinity region (axes and legend illegible); Bohr-effect annotation block; archival photograph of Jacques Monod.

### Designed allostery: glucose-sensitive insulin
- Sources: s-04.md
- Covers: A protein-engineered insulin whose glucose-affine linker plus a glucose/phenylalanine "glucose clamp" bind each other at low glucose and dissociate at high glucose, so insulin–receptor affinity depends on glucose concentration. Shows that designed allostery can turn a protein into a glucose-responsive sensor.
- Quantitative content: none legible (no axis values in the four plots); citation Hoog-Jensen et al., Nature 2024.
- Figures: three-column mechanism cartoon (glucose free → seated in pocket → bound/occluded) with two appended barrel groups; pyranose ring chemical structure with arrowed labels; surface rendering of the insulin hexamer with a magenta binding-site patch; 2 × 2 panel of data plots (axes and legends illegible).

### ATP synthase as a rotary molecular motor
- Sources: s-04.md
- Covers: ATP synthase as a rotary motor made of two motors — F₁ converts a proton gradient into rotation and F₀ uses ATP hydrolysis to rotate the other way — with a linked video and a pointer to the MIM track. Presented as the flagship protein machine.
- Quantitative content: scale bar 10 nm on the cryo-EM structure; structure/entry codes 6XPD and MTQ1; two distinct motors rotating in opposite directions; video URL on the slide.
- Figures: vertical cryo-EM model of the Mycobacterium tuberculosis ATP synthase with leader labels (Transmembrane, γ+ε+ complex, ATP carrier, F₁, MATEH, Stator, c-ring, αβ, SC, γ) and a 10 nm scale bar; hyperlink block to the video.

### Voltage-gated ion channels as biological transistors
- Sources: s-04.md, s-01.md
- Covers: Builds the transistor analogy step by step — MOSFET (source/drain/gate) → membrane as insulator and capacitor holding stored ions → membrane with a voltage-gated pore → single-channel current trace → sigmoidal gating curve — then explains how ligand- and voltage-gated cation/K⁺ channels generate the action potential. Also presents liposome, micelle and bilayer-sheet membrane architectures as experimental systems.
- Quantitative content: x-axis labelled Time (ms) on both graphs, no tick values legible; ion labels Cl⁻ and K⁺; device labels S, D, G.
- Figures: MOSFET cross-section cartoon; membrane-as-capacitor slab with Cl⁻/K⁺ and Extracellular/Intracellular labels; voltage-gated pore schematic; single-channel current trace (steep rise to plateau, exponential-like decay); sigmoidal gating curve with a shaded band; three membrane-architecture cartoons (Liposome, Micelle, Bilayer sheet); tall multi-row electrophysiology figure with a colour-bar legend (row labels illegible).

### Enzymes: nature's catalysts and the physics of catalysis
- Sources: s-05.md
- Covers: Enzymes are catalytic proteins that give living cells kinetic control, specificity and selectivity, at the cost of being expensive to make and fragile; surface-based heterogeneous catalysis is contrasted with single-active-site enzymatic catalysis. A catalyst lowers the activation-energy barrier without changing ΔG, and because rate depends exponentially on the barrier, small barrier reductions change rates by orders of magnitude.
- Quantitative content: `rate = e^{-E_a / RT}`; RT at room temperature ≈ 2.5 kJ/mol, so every 2.5 kJ of extra barrier costs a factor of e = 2.7 in rate; caption "The 2019 Nobel Prize in Chemistry and 1 October 2019"; Keller et al., Curr. Op. Struct. Biol. 2019.
- Figures: nitrogenase MoFe ribbon assembly (leader labels FeS protein, Moco, FeMo-co, MoFe protein, Fe protein, P protein, P-cluster); boxed heterogeneous-vs-enzymatic catalysis comparison including the cycle "binding → reaction → release"; free-energy-vs-time diagram with Reactants/Products, Eₐ and ΔG markers and two callout boxes.

### Enzyme mechanism case studies: carbonic anhydrase and nitrogenase
- Sources: s-05.md
- Covers: Carbonic anhydrase shows a metal-ion (Zn) active site that binds substrate and runs a catalytic cycle, speeding up CO₂ hydration to up to 60000 turnovers per second. Nitrogenase is a multi-enzyme complex with several metal centres (FeMo-co, P-cluster, 4Fe-4S) that reduces N₂ — a spontaneous (ΔG<0) reaction that still needs an external energy source because of its barrier, which is the setup for the Haber-Bosch energy-efficiency exercise.
- Quantitative content: `CO2 + H2O ⇌ HCO3^- + H^+`; up to 60000 reactions per second (turnover number, s⁻¹); `ΔG<0`; cluster stoichiometries Mo₇Fe₉S, 8Fe-7S, 4Fe-4S.
- Figures: carbonic anhydrase reaction scheme with "Carbonic anhydrase" under the arrow and "Bicarbonate" labelled; ribbon model with yellow active site plus a ball-and-stick metal-site inset (legend illegible); 2-D mechanism scheme with Zn, R groups, H₂O and OH⁻ and curved proton-transfer arrows; large nitrogenase complex model with the three labelled cofactor clusters.

### Industrial and biotechnological applications of enzymes
- Sources: s-06.md
- Covers: Enzymes have industrial value beyond biochemistry and can be engineered for new substrates and functions — green hydrogen and CO₂ capture, plastic/cotton/aggregate degradation, biofuel and high-value chemical synthesis, and stain removal; hydrolases are promiscuous catalysts. Cellulases act directly on solid cellulose to release glucose, PETases are naturally evolved enzymes that degrade man-made PET, and enzyme-based carbon capture is being pursued with a dedicated Aarhus centre operating since 2022.
- Quantitative content: global annual biomass production 1 × 10^11 tons sequestering 2 × 10^11 J; annual petroleum production 2 × 10^10 J; technically recoverable crude-oil endowment 2 × 10^10 J; renewal timescale "one decade"; centre operating since 2022; panel-C axis "Cutinase Activity (U/g)"; PET repeat unit [−O−CH2−CH2−O−C(=O)−C6H4−C(=O)−]ₙ.
- Figures: Novozymes building photo and an aerial landscape photo; promiscuous-enzyme pathway diagram with four coloured biomass substrates converging on one protein; three saturating line charts (axes illegible); cellulase rendered on a dark grey cellulose-fibre bundle with a small active-site schematic; PETase photo, SEM montages, cutinase-activity plot (ticks illegible) and engineered-PETase cartoon; industrial-emissions/green-energy composite image with "Novo Nordisk Foundation" and "CB BioInnovation Centre" overlay.

### Enzyme improvement: rational design, directed evolution and computational design
- Sources: s-06.md, s-07.md
- Covers: Enzymes can be improved by informed rational design using structure/function modelling, or by random variation plus selection, with computer simulation increasingly enabling the former. Directed evolution iteratively mutates a parent gene, screens variants and selects improved mutants for thermal stability, binding affinity and catalytic activity on natural and non-natural substrates; most variants are neutral or detrimental and destabilisation must be counteracted. Serine hydrolases can now be designed fully computationally, with experimental validation and a still-low hit rate as the remaining bottleneck ("the new frontier: fully computational enzyme design").
- Quantitative content: "Nobel Laureate in Chemistry 2018" (Frances Arnold); Cator & J. Leblanc et al., Science 2019, DOI 10.1126/science.aaw6852; citations Stemmer et al. 2012, Javid et al., PNAS 2019, Bichet and Wilson, PNAS 2000.
- Figures: boxed flow diagram (modelling of structure & function → screening → selection → repeated cycles → improved mutant enzymes, with "high-throughput screening" arrow); small bar chart (ticks illegible); two protein panels A/B compared (residue differences not determinable); directed-evolution workflow (parent gene/protein → random mutations → selection/screen into a purple microplate → YES/repeat loop, NO branch → evolved gene/protein); portrait of Frances Arnold; computational-design panels A (four structures with highlighted active sites) and B (four structures with a boxed catalytic-triad scheme) plus panel C, a full-width mechanism cycle (substrate → acyl-enzyme intermediate → water → product + regenerated enzyme), all captions illegible.

### Antibody architecture and antigen binding
- Sources: s-07.md
- Covers: Antibodies are very large glycoproteins that bind highly selectively and with high affinity to molecular signatures on pathogen surfaces, leading to neutralisation of the pathogen or toxic agent or to targeting them for degradation. Describes the Y architecture (two heavy chains, two light chains, Fab arms, Fc stem, hinge, disulfides) and bivalent binding of a forked antigen.
- Quantitative content: 2 heavy chains + 2 light chains; 2 bound antigen blobs at the Fab tips; domains V_H, C_H1, C_H2, C_H3, V_L, C_L; 3 antibody molecules drawn in the binding cartoon; colour key blue = heavy, green = light, red = antigen.
- Figures: Figure A "General structure of an immunoglobulin" (Y schematic with labels); Figure B "Secreted form of an immunoglobulin" (3-D IgG ribbon with yellow disulfide linkers and N/C termini, credit © THE UNIVERSITY OF IOWA. Figure 14.2); bivalent Y-versus-forked-antigen cartoon.

### Antibody diversity: V(D)J recombination, somatic hypermutation, class switching
- Sources: s-07.md
- Covers: Diversity is first generated by random V(D)J gene rearrangement (heavy chain V-D-J, light chain V-J), then amplified by junctional diversity from errors in joining, and by somatic hypermutation plus affinity maturation in which higher-affinity binders are selected. Class switch recombination changes only the constant region, leaving the variable region intact.
- Quantitative content: more than 10⁶ possible combinations of variable-region segments; three chromosomes numbered 2, 14 and 22 (heavy chain locus on 14, light chain loci on 2 and 22).
- Figures: three-block gene-rearrangement diagram (germline DNA with V/D/J/constant ticks on chromosomes 2/14/22 → rearranged DNA after transcription → pre-mRNA/mRNA → protein → Y-shaped antibody with antigen and B cell), with call-out boxes "Combinatorial diversity", "Junctional diversity", "Somatic hypermutation", "Class switch recombination".

### Antibody applications: detection, diagnostics and Alzheimer's therapeutics
- Sources: s-07.md
- Covers: Because of their specificity and affinity, antibodies identify, label or tag biomolecules — Western blot detection (very widely used, though mass spectrometry superseded it in some places), in vivo staining of tissues, disease diagnostics and therapeutics. Monoclonal antibodies against different epitopes of the same amyloid-β fibril (aducanumab, crenezumab, bapineuzumab, gantenerumab) are candidate Alzheimer's therapies with contested efficacy and risks of inflammation, swelling and bleeding; a Lundbeck press release on the AMULET phase II trial of Lu AF82422 in Multiple System Atrophy is used as a worked example of a non-significant primary endpoint.
- Quantitative content: Aducanumab FDA approved June 2021 (first Alzheimer drug since 2003); Lecanemab FDA approved December 2022; "Update 7/24: EMA does NOT approve Lecanemab"; "Update 2025: Lecanemab approved for early stage AD"; AMULET phase II, n=14 AF82422 across 22 patients, fifteen mAbs in the proof-of-concept study, P<0.05 not met on the LMFD total score; press release dated Jan 11, 2024 4:46 CET.
- Figures: Western blot (maroon background, one sharp upper band, faint lower bands; lane digits illegible); multi-colour immunofluorescence micrograph of a cell; amyloid-β epitope map with four mAbs around a blue double-twist β-sheet fibril; 2 × 3 grid of amyloid-PET-style brain scans; aducanumab carton and vials; Lundbeck press-release screenshot.

## Formulas seen
- `S = k_B ln(3^n) = n k_B ln(3) ≈ 100 k_B ln(3)` — s-02.md — configurational entropy of a 100-residue chain with 3 states per residue.
- `ΔS ≈ -100 k_B ≈ -200 kJ/mol` — s-02.md — entropic penalty paid on folding.
- `σ² = ⟨R²⟩ − ⟨R⟩² = ⟨R²⟩ − 0 = 1/3 N b²`, with `⟨R⟩ = N b = L l` — s-02.md — variance of the end-to-end vector of a random coil and the relation between segment count, segment length and total contour length (as printed; verify).
- `√⟨R²⟩ = √N l = √T l ≈ √T` — s-02.md — root-mean-square end-to-end distance of an N-segment chain.
- `(f) = dF/dx = k_B T d²R/dR` and `⟨f⟩ = − (k_B T / N b²) R` — s-02.md — entropic restoring force of a stretched disordered chain and its mean force–extension relation (the first transcription is flagged as ambiguous).
- `P(R) = (3 / 2π N b²)^{3/2} e^{−3R²/2Nb²}` — s-02.md — radial distribution of the end-to-end distance.
- `S(R⃗) = k_B ln(P(R⃗)) + C_α` — s-02.md — Boltzmann entropy at a given extension (up to an additive constant).
- `rate = e^{-E_a / RT}` — s-05.md — exponential dependence of reaction rate on the activation barrier.
- `CO2 + H2O ⇌ HCO3^- + H^+` and `ΔG < 0` — s-05.md — the carbonic anhydrase substrate reaction and the spontaneity of the nitrogenase-catalysed N₂ reduction.
- `[-O-CH2-CH2-O-C(=O)-C6H4-C(=O)-]_n` — s-06.md — PET repeat unit.
- `α = pH 7.5`, `σ = pH 6.8` — s-04.md — labels of the two oxygen-binding curves in the Bohr effect.
- `P<0.05` — s-07.md — significance threshold not reached on the AMULET primary endpoint (LMFD total score).

## Numbers worth quoting
- 100 aa, 3 states per residue — s-02.md — the running toy model used for both Levinthal and chain entropy.
- 1 ns / more than 10^25 years — s-02.md — time to explore one protein's states vs all conformations.
- 20–25 kJ/mol per hydrogen bond; ca. 2 bonds difference folded vs denatured — s-02.md — why H-bonding cannot alone stabilise a fold.
- −200 kJ/mol — s-02.md — entropic penalty of folding (ΔS ≈ −100 k_B).
- 1/3 N b² and √N l — s-02.md — random-coil end-to-end statistics used for the DNA entropics exercise.
- 1985; 32 beads; 2% — s-02.md — Dill's HP model, its enumerated chain length and the share of sequences with a unique ground state.
- 50% of eukaryotic proteins — s-02.md — upper bound on proteins containing non-structured regions.
- 314–3487 / 39–42 / 140 / 147 / 129 / 167 / 30 / 253 residues — s-03.md — lengths of huntingtin, Aβ, α-synuclein, TTR, lysozyme, apolipoprotein A-I, ABri/ADan and PrP.
- 80.88% Yes / 19.12% No — s-03.md — live poll on family exposure to neurodegenerative disease.
- pH 7.5 and pH 6.8, and 1965 — s-04.md — the two hemoglobin oxygen-binding curves (Bohr shift) and the Nobel Prize in Physiology/Medicine to Jacques Monod.
- 10 nm; 6XPD; MTQ1 — s-04.md — scale bar and structure codes for the ATP synthase cryo-EM model.
- 2.5 kJ/mol and e = 2.7 — s-05.md — RT at room temperature and the rate factor lost per 2.5 kJ of extra activation barrier.
- 60000 s⁻¹ — s-05.md — carbonic anhydrase turnover number (up to).
- Mo₇Fe₉S, 8Fe-7S, 4Fe-4S — s-05.md — nitrogenase cofactor and cluster stoichiometries.
- 1 × 10^11 tons biomass; 2 × 10^11 J sequestered; 2 × 10^10 J petroleum; one decade — s-06.md — the biomass-versus-oil energy argument for cellulases.
- 2018 (Frances Arnold's Nobel Prize) — s-06.md; 2019 and DOI 10.1126/science.aaw6852 — s-07.md — directed evolution and fully computational design of serine hydrolases.
- More than 10⁶ combinations; chromosomes 2, 14, 22 — s-07.md — antibody V(D)J diversity.
- June 2021 / 2003 / December 2022 / 7/24 / 2025 — s-07.md — aducanumab and lecanemab approval timeline.
- n=14 of 22 patients; fifteen mAbs; P<0.05; phase II — s-07.md — AMULET trial of Lu AF82422 in Multiple System Atrophy.

## Cross-cutting threads
- The same 100-residue, 3-states-per-residue toy chain runs through the Levinthal calculation and the chain-entropy slide, and its `1/3 N b²` random-coil statistics are then reused for the single- vs double-stranded DNA comparison (s-02.md) — a running example worth carrying between topics.
- Proteins as machines: the charge-separation-to-conducting-state diagram on p-06 (s-01.md) becomes the transistor analogy and action potential on p-22/p-23 (s-04.md), and the rotary motor on p-21 (s-04.md) — one theme, three mechanical examples.
- The Vevox live polls are a recurring audience-engagement device: a family-exposure poll on neurodegeneration (s-03.md) and a Bohr-effect poll (s-05.md); note two different join codes, 144-181-106 (s-01.md) and 144-181-108 (s-03.md, s-05.md).
- Marginal stability links the forces that hold a fold together to the forces that destroy it: hydrogen bonds and entropy (s-02.md) vs the aggregation network and the edge of solvability (s-02.md, s-03.md).
- Amyloid is both the disease mechanism and the drug target — fibril formation and misfolding diseases in s-03.md, amyloid-β epitope antibodies in s-07.md.
- Engineering thread: rational design (s-06.md) → fully computational design (s-07.md) → directed evolution (s-06.md), with the "red title = key slide" convention (announced in s-01.md) marking these slides.
- Nobel prizes are the recurring historical anchor: Anfinsen 1972, Monod 1965, the 2019 chemistry prize with 1 October 2019, Frances Arnold 2018 (s-02.md, s-04.md, s-05.md, s-06.md); red-outlined callout boxes point forward to specific exercises (Exercises 1, 2, 3 and twice Exercise 5), whose numbering must be reconciled against the exercise sheets in the later batches.

## Exercise questions seen
- s-02.md (p-09) — forward reference: "In Exercise 2 you will compare the entropic statistics of single-stranded and double-stranded DNA." — topic: entropic elasticity of disordered chains.
- s-02.md (p-10) — forward reference, partly obscured: "In Exercise 5 you will calculate protein folding and the unique HP folding" — topic: HP lattice model (note: Exercise 5 also appears on p-36 of s-06.md).
- s-05.md (p-28) — forward reference: "In Exercise 1 you will work with the concept of enzymatic energy landscapes" — topic: catalysis and activation energy.
- s-05.md (p-30) — forward reference: "In Exercise 3 you will compose the energy efficiency of nitrogenase and the Haber-Bosch process." — topic: nitrogenase.
- s-06.md (p-36) — forward reference: "In Exercise 5 you will think about enzyme improvement." — topic: rational design vs directed evolution.
- s-03.md (p-14, p-15) — live poll: "Do you have anyone in your immediate family who suffers from, or who has died of, a neurodegenerative disease, such as Alzheimer's or Parkinson's?" (Yes/No; results Yes 80.88%, No 19.12%) — topic: aggregation diseases.
- s-05.md (p-25, p-26) — live poll with four options: "Why is the affinity of hemoglobin for oxygen decreasing at low pH?" — (1) "Low pH is not physiological, so this is just an evolutionary 'accident'." (2) "When the organism is working without sufficient access to oxygen, then acidic metabolites accumulate in the muscles and more oxygen is delivered to hemoglobin." (3) "HbO⁺ ions at lower pH outcompete oxygen at the hemoglobin binding site." (4) "Low pH can denature haemoglobin, so it releases its bound oxygen to become more stable." (all four show 80.0% on the results screen; option 2 is formatted as the intended answer) — topic: allostery and the Bohr effect.
- No exercise-sheet pages are present in s-01.md … s-07.md; the sheets live in later batches (batch-12-6.md and batch-13-6.md, digested in parts 2+), so the wording of Exercises 1–6 is not available in this part.

## Reading gaps
- s-02.md and s-03.md: s-02 p-09 equation block is a best-legible transcription — `(R⃗) = x_N^2 y_N^2 z_N^2` looks like a mis-rendering and `(f) = dF/dx = k_B T d²R/dR` is ambiguous in its derivatives, so verify before publishing; that page's Key Point paragraph is mostly illegible (only the 1/e² decorrelation fragment survived) and Figure 3's horizontal-axis label and all ticks are unreadable. s-02 p-07 tiny labels in the Anfinsen dogma schematic and funnel panel A axes; p-08 caption wording and individual bond labels; p-10 legend entries and Figure 1's first caption word only approximate, red Exercise 5 overlay partly obscured; p-11 legend ordering uncertain, middle-panel axes and histogram ticks illegible; p-12 tick values illegible and "synergised" is as printed (likely a typo for "aggregated"). s-03 p-13 three table rows unreadable plus structure cells for lysozyme, fibrinogen Aα, apolipoprotein A-I and ABri/ADan (fibrinogen Aα length illegible); p-16 bullet text only partly legible, panel D axis titles and ticks illegible, no scale-bar lengths readable; p-17 concentration numbers, phase-diagram and curve ticks, colour-bar title illegible; p-18 all axis tick values, network protein labels and legend items 1–5 illegible, and the margin note on "T" is transcribed as printed and reads oddly.
- s-04.md: p-19 graph axes, legend and second heading line illegible and the number of overlaid sigmoids is approximate; p-20 all axis labels, tick values, legend entries and the three column headings illegible, so the four plotted quantities cannot be named; p-22 row labels, callouts, axis labels and scale-bar label illegible; p-23 both graphs' y-axis labels, tick values and annotations illegible.
- s-05.md and s-06.md: p-27 peripheral subunit labels illegible and the "Figure 4.1 …" caption only partly legible; p-28 free-energy graph has no numerical ticks so no barrier heights in kJ/mol can be read; p-29 small legend and residue labels illegible, "cation dioxide" is as printed; p-30 no data beyond the three cluster stoichiometries ("lightening" as printed); p-31 citation only approximate and the four promiscuous-enzyme products are not written; p-32 chart axes/ticks and caption first word illegible; p-33 all SEM scale-bar lengths and panel-C ticks and variant labels illegible, so no data values are transcribable, and the red residue labels D1/D2/D3/D5/D6 cannot be confirmed; p-34 the word before "BioInnovation Centre" is not fully legible; p-35 bar-chart ticks illegible and the A/B residue differences cannot be determined.
- s-07.md: p-37 author names (only "Kenneth N. S. Stone" and "David Baker" are confident), per-structure captions and the catalytic-triad inset illegible; p-39 bottom-left credit and one bracketed span in the Key Point illegible; p-40 blot lane/marker digits illegible and no magnification printed on the micrograph; p-41 brand names render as "Adubel" and "Ebglyss" with uncertain legibility and the brain scans carry no numbers; p-42 bullet wording at the edge of legibility and the breadcrumb is truncated.
- Poll screens (s-03.md p-14/p-15, s-05.md p-25/p-26) carry no scientific content and no answer key is recorded in the notes — the correct option for the Bohr-effect poll is inferred only from formatting; administrative slides (course sign-up, Vevox join, the 5-minute break) carry no lecture content and should be kept at low priority in the website.
