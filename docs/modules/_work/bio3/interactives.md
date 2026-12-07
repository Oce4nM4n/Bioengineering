# BIO3 — interactive plan

4 calculators, 4 simulations. Every high-priority topic carries at least one interactive.

### enzyme-barrier-rate
- Name: Enzyme barrier and rate calculator
- Topics: enzyme-catalysis, module-orientation-and-take-homes
- Why: How many times faster is one step of an enzyme reaction than the reverse, and how much barrier must be removed to buy a given speed-up?
- Solves for (default): k_fwd/k_rev; also k, ΔΔG‡, RT.
- Equations:
  - k = A·exp(−ΔG‡/(RT))
  - k_fwd/k_rev = exp((ΔG‡_rev − ΔG‡_fwd)/(RT))
  - ΔΔG‡ = ΔG‡_rev − ΔG‡_fwd = RT·ln(k_fwd/k_rev)
  - ΔE_a = RT·ln(k_2/k_1)
- Variables:
  - ΔG‡_fwd — forward barrier above the ES valley — kJ/mol
  - ΔG‡_rev — reverse barrier above the same valley — kJ/mol
  - RT — molar thermal energy (2.5 kJ/mol at 298 K) — kJ/mol
  - k — rate constant of one step — s^-1
  - A — pre-exponential factor — s^-1
  - ΔΔG‡ — barrier difference — kJ/mol
- Example scenario: ΔG‡_fwd = 10 kJ/mol, ΔG‡_rev = 25 kJ/mol, RT = 2.5 kJ/mol → ΔΔG‡ = 15 kJ/mol and k_fwd/k_rev = e^6 = 4.0×10^2; with A = 1×10^12 s^-1, k_fwd = 1.8×10^10 s^-1 and k_rev = 4.5×10^8 s^-1. Rejects ΔG‡ < 0 or RT ≤ 0, and names which input is missing if only one barrier is entered.

### entropic-stretch-force
- Name: Entropic stretching force (ssDNA vs dsDNA)
- Topics: entropic-elasticity
- Why: How much force does it take to hold a disordered chain at a given extension, and how much harder is ssDNA than dsDNA?
- Solves for (default): |f| for the chosen strand; also l, N, R, k_spring, f_ss/f_ds.
- Equations:
  - l = 2p
  - N = L/l
  - f = −k_B·T·3R/(N·l²) = −k_spring·R
  - k_spring = 3·k_B·T/(N·l²) = 3·k_B·T/(2·L·p)
  - R = |f|·N·l²/(3·k_B·T)
  - f_ss/f_ds = (N_ds·l_ds²)/(N_ss·l_ss²) = p_ds/p_ss
- Variables:
  - L — contour length — nm
  - p — persistence length (50 dsDNA, 2.2 ssDNA) — nm
  - l — Kuhn length = 2p — nm
  - N — Kuhn segments = L/l — 1
  - R — end-to-end distance — nm
  - T — temperature — K
  - k_B — Boltzmann constant — J/K
  - f — restoring force — pN
  - k_spring — entropic spring constant — pN/nm
- Example scenario: L = 10 µm, R = 5 µm, T = 298 K: dsDNA p = 50 nm → f = 62 fN (the exercise's 60 fN); ssDNA p = 2.2 nm → f = 1.4 pN; ratio 22.7 ≈ 23×. Rejects R > L (a chain cannot be stretched past its contour), p ≤ 0, T ≤ 0, and says which of L, p, R, T is missing.

### antivenom-dose
- Name: Antivenom dose and vial calculator
- Topics: antibodies-and-antivenom
- Why: How many people could one bite kill, and how many vials of antivenom must a patient receive?
- Solves for (default): N_vials; also N_victims, n_toxin, m_Ab, M̄.
- Equations:
  - m_lethal = m_venom / LD50
  - N_victims = floor(m_lethal / m_victim)
  - M̄ = (Σ w_i·M_i)/(Σ w_i), renormalised over the relevant share
  - n_toxin = m_injected / M̄
  - m_Ab = r·n_toxin·M_Ab
  - N_vials = ceil(m_Ab / m_vial)
- Variables:
  - m_venom — venom per bite — mg
  - m_injected — venom actually delivered (50 % yield) — mg
  - LD50 — median lethal dose — mg/kg
  - m_victim — body mass per victim — kg
  - N_victims — animals killed at 50 % probability — 1
  - w_i — mass share of toxin class i — %
  - M_i — molar mass of toxin class i — kDa
  - M̄ — mean molar mass of the toxins — g/mol
  - n_toxin — moles of toxin injected — mol
  - r — antibodies per toxin molecule (4) — 1
  - M_Ab — IgG molar mass (150) — kDa
  - m_Ab — antibody mass needed — g
  - m_vial — antibody per vial (1) — g
  - N_vials — vials to give — 1
- Example scenario: Puff adder, 290 mg per bite at 50 % yield → 145 mg injected; LD50 = 0.389 mg/kg → m_lethal = 745.5 kg → 9 people of 80 kg or 29 820 mice of 25 g. Composition SVMP 38.46 %/50 kDa, SVSP 19.48 %/30, PLA2 4.3 %/14, disintegrins 17.8 %/9.5, lectins 13.2 %/28, non-relevant 6.76 % → relevant 93.24 %, M̄ = 3106.3/93.24 = 33.3 kDa, n_toxin = 4.35 µmol, m_Ab = 4×4.35×10^-6×150 000 = 2.6 g → N_vials = 3. Rejects negative masses, LD50 ≤ 0, r < 1, and warns when class shares do not sum to 100 %.

### peptide-mass-mz
- Name: Peptide synthesis, mass and m/z calculator
- Topics: protein-production-and-turnover
- Why: How long a peptide can be made chemically, and what mass-to-charge ratio will the mass spectrometer record for it?
- Solves for (default): m/z; also M, z, n_couplings, N_species.
- Equations:
  - Y = Y_coupling^n
  - n_max = floor(ln Y_target / ln Y_coupling)
  - N_species = 2^n
  - M = Σ M_i − (n_res − 1)·M_H2O
  - z = z_N + z_C + Σ z_j
  - m/z = (M + z·m_p)/z
  - z = M/(m/z − m_p)
- Variables:
  - Y_coupling — success of one coupling step (0.99) — 1
  - Y_target — required fraction of correct product (0.5) — 1
  - n_couplings — peptide bonds formed — 1
  - N_species — distinct species in the flask — 1
  - M_i — free amino-acid molar mass — g/mol
  - M_H2O — water molar mass (18.015) — g/mol
  - n_res — residues in the chain — 1
  - M — peptide molar mass — g/mol
  - z — charge of the ionised peptide — 1
  - m_p — proton mass (1.007) — g/mol
  - m/z — mass-to-charge ratio — 1
- Example scenario: F G K A E L: Σ M_i = 753.848 g/mol − 5×18.015 → M = 663.773 g/mol; very acidic pH gives z = +2 (N-terminus and Lys; C-terminus and Glu protonated) → m/z = (663.773 + 2×1.007)/2 = 332.9. SPPS: Y_coupling = 0.99, Y_target = 0.5 → 68 couplings (69 residues, 50.5 % correct) and N_species = 2^68 = 2.95×10^20. Rejects unknown residues, Y outside (0,1], n_res < 1, m/z ≤ m_p.

### folding-entropy-funnel
- Name: Folding funnel — entropy penalty and sequence space
- Topics: protein-structure-and-folding, module-orientation-and-take-homes
- Purpose: Show that the entropic price of folding grows linearly with chain length while the conformational search space grows exponentially, so folding must be guided.
- Parameters: n (residues) moves N_states and ΔS_folding; q (states per residue) moves N_states and ΔS_folding; T (K) moves ΔG_folding; ΔH_res (kJ/mol per residue) moves ΔG_folding.
- Model equations:
  - N_states = q^n
  - S_unfolded = R·ln(N_states)
  - ΔS_folding = −n·R·ln q
  - ΔG_folding = n·ΔH_res − T·ΔS_folding
  - ΔG_res = ΔG_folding/n
  - N_aa = 20^n, N_DNA = 4^n, ratio = 5^n
  - t_search = N_states × 1 ns
- Observable: log10 N_states vs n and ΔG_folding vs n (≥ 20 points each), plus N_states, ΔS_folding (J/mol/K), ΔG_folding (kJ/mol), ΔG_res, the search time in years and the 20^n : 4^n ratio; every parameter above moves at least one of these.
- Example scenario: n = 100, q = 3, T = 298 K, ΔH_res = −4.0 kJ/mol → N_states = 5.15×10^47, ΔS_folding = −914 J/(mol·K), ΔG_folding = −400 + 272 = −128 kJ/mol (−1.28 kJ/mol per residue), exhaustive search ≈ 1.6×10^31 years.

### directed-evolution-library
- Name: Directed evolution — library size and hit probability
- Topics: protein-engineering
- Purpose: Show the trade-off between library size, per-clone improvement probability and the chance of finding an improved variant.
- Parameters: L (binding-region length) moves N_single, N_double, N_total; n_alt (alternatives per position) moves N_single, N_double; N (library screened) moves N_hits and P_hit; p (per-clone improvement probability) moves N_hits and P_hit; P_target moves N_min.
- Model equations:
  - N_single = L·n_alt
  - N_double = C(L,2)·n_alt²
  - N_total = N_single + N_double + 1
  - N_hits = N·p
  - P_hit = 1 − (1 − p)^N
  - N_min = ceil(ln(1 − P_target)/ln(1 − p))
- Observable: P_hit vs N (log N, ≥ 20 points) and N_hits vs N curves, plus N_single, N_double, N_total, expected hits, P_hit and N_min; every parameter moves one of these.
- Example scenario: L = 25, n_alt = 19 → 475 single mutants, 108 300 double mutants, 108 776 sequences in total; N = 1×10^6, p = 1×10^-4 → 100 expected hits and P_hit ≈ 1 (1 − 3.7×10^-44); N_min for P_target = 0.95 is 29 956 clones.

### nitrogen-fixation-energy
- Name: Nitrogen fixation — nitrogenase versus Haber-Bosch
- Topics: enzyme-catalysis, protein-machines-and-allostery
- Purpose: Compare the two ammonia routes per mole of NH3, size the catalyst a plant needs, and count the protons the ATP synthase machine must move to pay for the enzyme's ATP.
- Parameters: n_ATP per NH3 (8) moves E_Nase and H+ per NH3; q_ATP (kBT per ATP, 12) moves E_Nase; T (K) moves E_Nase and the temperature curve; E_ton (GJ per ton NH3, 30) moves E_HB; target (ton NH3/h, 1) moves catalyst mass; activity (µmol/g/h, 30 000) moves catalyst mass; H_per_ATP (c-ring stoichiometry, 10) moves H+ per NH3.
- Model equations:
  - E_Nase = n_ATP·q_ATP·R·T
  - E_HB = E_ton·M_NH3/m_ton
  - E_HB/E_Nase
  - m_cat = target·m_ton/(M_NH3·activity)
  - H_per_NH3 = n_ATP·H_per_ATP
- Observable: energy per mol NH3 vs T for both routes (two curves, ≥ 20 points each) and catalyst mass vs activity (log activity), plus E_Nase, E_HB, the ratio, m_cat in g and tonnes, and H+ per NH3; every parameter moves one of these.
- Example scenario: 8 ATP per NH3, 12 kBT per ATP, T = 298 K → E_Nase = 8×12×2.48 = 238 kJ/mol; 30 GJ per ton → E_HB = 510 kJ/mol; ratio 2.1; target 1 ton/h at 30 000 µmol/g/h → m_cat = 1.96×10^6 g = 1.96 t; at 10 H+ per ATP, 80 H+ per NH3.

### hbs-polymerisation-threshold
- Name: Sickling — the polymerisation threshold
- Topics: misfolding-and-aggregation
- Purpose: Show why sickling is a threshold process rather than a gradual one, and how chain length decides whether a disordered segment aggregates at all.
- Parameters: c_T (mM) moves fraction polymerised and fibre concentration; c* (mM, 0.10) moves the threshold; n (tetramers per fibre, 100) moves fibre concentration; N (chain length, residues) moves chi_c; chi (0.55) moves chi_c and the critical length.
- Model equations:
  - c = min(c_T, c*)
  - c_poly = c_T − c
  - fraction = c_poly/c_T
  - [HbS]_n = c_poly/n
  - chi_c = 0.5·(1 + 1/√N)
  - N_crit = 1/(2·chi − 1)²
- Observable: fraction polymerised vs c_T (≥ 20 points) and chi_c vs N with the disease lengths 30, 100 and 3487 marked, plus c, c_poly, fraction, fibre concentration, chi_c and N_crit; every parameter moves one of these.
- Example scenario: c_T = 0.30 mM, c* = 0.10 mM, n = 100 → free tetramer 0.10 mM, 0.20 mM locked in fibres (67 % polymerised), fibre concentration 2.0 µM; chi_c = 0.59 at N = 30, 0.55 at N = 100, 0.51 at N = 3487, so chi = 0.55 demixes segments of 100 residues or more.

## Topic with no interactive
- proteins-as-materials-and-food (medium) — E23 and E24 ask only for a definition and for examples, and the digests record no numeric data for silk, pea protein or the filtration fibres (axes illegible; "no printed mechanical-property numbers support the silk-versus-silkworm claim"), so a calculator there would have to invent its inputs. The two formulas cards that do exist for it (silk strength/toughness, self-assembly ΔG) answer no exam question.
