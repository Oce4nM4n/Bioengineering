# proteins-as-materials-and-food — verification

## Errors

1. **theory-proteins-as-materials-and-food.json** (Details block): `the entropic penalty ΔS ≈ -100 k_B ≈ -200 kJ/mol`. Wrong units and wrong number. Entropy cannot carry kJ/mol. −100 k_B = −1.381e−21 J/(K·molecule) = **−0.831 kJ/(mol·K)**; the energy equivalent is TΔS = **−248 kJ/mol** at 298 K. Correct: "ΔS ≈ −100 k_B ≈ −0.83 kJ/(mol·K), i.e. TΔS ≈ −248 kJ/mol at 298 K".

2. **theory** (equation-block caption + Details block; reused in examples-1 verification): "one hydrogen bond is worth no more than 20–25 kJ/mol, and folded versus denatured protein differ by only ca. 2 such bonds, so the native state wins by a small net margin". The stated numbers do not produce a marginal fold: 2 bonds × 20–25 kJ/mol = 40–50 kJ/mol = 16–20 RT at 298 K, so K = e^16–e^20 ≈ 9e6–5e8 — folding would be effectively irreversible and the landscape not rugged. A "small net margin" needs the folded-minus-denatured difference to be of order RT (0–12 kJ/mol). Also the net worth of one H-bond in water is ~2–6 kJ/mol (5–20 kJ/mol only for a buried, desolvated pair/salt bridge), so 20–25 kJ/mol is not the value of one bond. Correct: "a hydrogen bond is worth a few kJ/mol net in water (up to ~20 kJ/mol for a buried desolvated pair), and folded and denatured protein differ by only a few kJ/mol of net stability, i.e. of order RT". (The 20–25 kJ/mol figure itself is not in the survey notes; it is attributed to the prerequisite topic.)

3. **theory** (first paragraph): "before closing with protein as food (p-56)". Deck order (s-10) is p-56 → p-57/58 → p-59 → p-60, so the food slide *precedes* the materials section; the lecture does not close with it. Correct: "the food section (p-56) comes before the materials section (p-59–p-65)".

4. **theory** (equation-block caption): "Strength σ is the force a cross-section carries at failure". A stress is force per area, not force. Correct: "the force per unit original cross-section that the fibre carries at failure (σ = F_max/A)".

5. **theory** (equation-block caption): "an interaction worth only a few kJ/mol already populates the assembled state overwhelmingly". 3 kJ/mol = 1.21 RT → K = 3.4 → 77 % assembled; 5 kJ/mol → K = 7.5 → 88 %. "Overwhelmingly" needs ≈6 kJ/mol (K ≈ 11, 92 %). Reword to "a margin of 5–10 kJ/mol (2–4 RT) shifts the equilibrium strongly to the assembled state".

6. **examples-proteins-as-materials-and-food.json**, id `bio3-e-proteins-as-materials-and-food-3`: no `formulaIds` key, although examples 1 and 2 each name their card. It should be `["bio3-f-proteins-as-materials-and-food-metal-binding-capacity"]`.

7. **practice-proteins-as-materials-and-food.json**, id `bio3-q-proteins-as-materials-and-food-4`: `formulaIds` lists `bio3-f-...-self-assembly-equilibrium`, but this Vevox/amyloid interpretation question uses no free-energy or equilibrium formula. Should be `[]`.

## Checks passed

Re-derived every numeric claim (values below are what I recomputed, independently of the shown route):

- Formula card 1 (self-assembly): RT = 8.314×298 = **2477.6 J/mol = 2.478 kJ/mol**; ΔG = −30.0 + 17.88 = **−12.12 kJ/mol**; exp(12120/2478) = exp(4.891) = **133**; assembled fraction 133/134 = **0.993**. Mistake-note value: exp(20/2.478) = **3.2e3**. Rearrangements ΔG° = −RT ln K and T = (ΔH−ΔG)/ΔS correct.
- Formula card 2 (strength/toughness): A = π(5e−6)² = **7.854e−11 m²**; σ = 0.100/7.854e−11 = **1.273e9 Pa = 1273 MPa**; U = ½·1000·0.020 + ½·(1000+1273)·0.18 = 10 + 204.6 = **215 MPa = 215 MJ/m³**. 1 Pa = 1 J/m³ and 1 µm² = 1e−12 m² correct.
- Formula card 3 (metal binding): 8/50000 = **1.60e−4 mol sites/g protein**; ×207.2 = **33.2 mg Pb/g protein**; ×0.35 = **11.6 mg/g dry fibre**; ×0.78 = **9.05 mg/g working**; 0.72/9.05 = **0.0796 g ≈ 80 mg fibre**. Rearrangement s = C·M_prot/(w_p·M_metal) is algebraically right.
- Example 1: T_c = 60.0/0.160 = **375 K (101.9 °C)**; ΔG = −60.0 + 47.68 = **−12.32 kJ/mol**; exp(12320/2478) = **144**; f = 144/145 = **0.993**. Independent van 't Hoff: 60000/2478 − 160/8.314 = 24.213 − 19.246 = **4.967 → 144**. Error-case values −56.0 kJ/mol (T = 25) and −107.7 kJ/mol → K ~ 1e19 both correct.
- Example 2: strength 0.250/5.00e−10 = **500 MPa**; U = 3.0 + 72.0 = **75.0 MPa = 75.0 MJ/m³** (rectangle+triangle cross-check 54+18 = 72 ✓); V = 5.00e−10 m³, m = 1300·V = **6.5e−7 kg (0.65 mg)**; W = 75.0e6·5.00e−10 = **3.75e−2 J (37.5 mJ)**; mean load 0.0375/0.20 = **0.1875 N = 75 % of 0.250 N** ✓; modulus 300/0.020 = **15 GPa** ✓. Diameter cross-check: π(25.2e−6)²/4 = 4.99e−10 m² → 0.250 N over it = **501 MPa** ✓.
- Example 3: 5/60000 = **8.33e−5 mol/g protein** → **17.3 mg Pb/g protein**; ×0.45 = **7.77 mg/g fibre**; 6.0/7.77 = **77 %**; 5.0 L × (0.10−0.010) mg/L = **0.45 mg**; /6.0 mg/g = **0.075 g (75 mg)**; back-check 0.50 − 0.45 = 0.05 mg = **0.010 mg/L** ✓; 5 × 207.2 = 1036 g Pb per 60000 g protein = **17.3 mg/g** ✓; 17.3/7.77 = **2.23×** overestimate ✓.
- Practice 1: ΔG = −52.0 + 44.70 = **−7.30 kJ/mol**; exp(7300/2478) = exp(2.946) = **19.0**; f = 19/20 = **0.950**; T_c = 52.0/0.150 = **346.7 K (73.6 °C)**.
- Practice 2: E = 400/0.025 = **16.0 GPa**; U = 5.00 + ½(1000)(0.215) = 5.00 + 107.5 = **112.5 MPa = 112.5 MJ/m³**; A = π(20e−6)²/4 = **3.142e−10 m²**; F = 600e6 × 3.142e−10 = **0.1885 N (189 mN)**.
- Practice 3: **33.2 → 11.6 mg/g**, 9.0/11.6 = **78 %**, 4.0 L × 0.18 mg/L = **0.72 mg**, /9.0 = **0.080 g (80 mg)** — matches formula card 3's worked example exactly.
- Practice 4: 4 × 80 = **320 responses** and 4 × 80 % = **320 %** > 100 %, so the results panel cannot be real poll data ✓.
- Against the notes: p-61 amyloid definition verbatim, "~10–14 filaments", 4 panels A–D, cross-β N–H···O=C ladder, "remarkable order and mechanical properties" ✓; p-62 "basic metal ions" = lead/mercury/cadmium, 8 bar charts, BluAct, amines/thiols ✓; p-63 heat + acidic pH → filaments → films/foils, 4-stage strip, 3×2 micrograph grid, x ≈ 0–300, y ≈ 0–1, Xampla ✓; p-64 surgery/ropes/textiles, "only economically viable method … recombinant protein production", ~6 panels A–F, superiority to silkworm silk qualitative with no numbers ✓; p-65 liquid storage, changing chemical environments, microfluidics, Holthausen et al. PLoS 2019, 5 panels A–E, 4-colour legend, apparatus A–D + table ✓; p-56 four protein sources verbatim, NRF SEEDFOOD, "VIGOR IN VITRO", GFP, "75.0"/"High", "B3", biomass argument ✓; p-57/58 poll ID 144-181-108, 0 % on the question screen, 80 (80 %) on all four options of the results screen, question text ✓; p-59 long bone / two mushrooms / dandelion seed head and "not necessarily soft and squishy … components of composite materials" ✓; p-66 "digital information … analog complexity" ✓.

## Not verifiable

- The "evidence list" IDs E23 (self-assembly) and E24 (sustainable food proteins) and the claim that they carry no quiz item: no evidence list exists in s-10/s-11.
- The 20–25 kJ/mol H-bond value and the "ca. 2 bonds" folding-stability numbers: not in s-10/s-11 (attributed to the prerequisite topic "protein structure and folding", whose notes I was not given).
- "Xampla BIOLOGICS": the notes name only "Xampla"; the "BIOLOGICS" qualifier is not in the notes.
- "a capsid built from subunits on a hexagonal lattice" (p-60 figure caption): the notes describe a 12-virus gallery with icosahedral particles, one showing "a regular capsid lattice"; "hexagonal" is the caption author's reading of the schematic, not a slide claim.
- All slide numbers that the notes record as illegible (p-61/p-63/p-64 scale bars, all eight p-62 chart axes, p-63 line-graph titles and legend, p-64 scale bars, p-65 table cells and bar-chart values) — no numbers are claimed for these in the module, and none could be checked.
- "the same scale as published spider-silk values" (example 2 verification, order 10^2 MJ/m³): no source given; not checkable from the notes.
