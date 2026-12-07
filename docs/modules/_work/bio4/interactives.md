# BIO4 — interactive plan

4 calculators, 4 simulations; every topic covered. The site ships the codon table the slides lack. Curves ≥60 points; no Math.random (seeded LCG). Functions: ceil, floor, mod, max, log10, exp, ln, Phi.

### mutation-effect-calculator
- Name: Mutation effect calculator
- Topics: mutation-and-genetic-code
- Why: Which codon and amino acid does a mutation at DNA position p hit, and is the protein unchanged, changed, truncated or frame-shifted?
- Equations:
  - n_c = ceil(p/3)
  - b = ((p-1) mod 3)+1
  - p = 3*(n_c-1)+b
  - L = floor((p_stop-1)/3)
  - p_stop = 3*L+1
  - Δn = n_ins - n_del
- Variables:
  - p — DNA position — 1
  - n_c — codon number — 1
  - b — base slot — 1
  - p_stop — stop-codon start — 1
  - L — polypeptide length — aa
  - n_ins, n_del — inserted, deleted bases — 1
  - Δn — net indel — 1
- Default solve: n_c, b from p; L from p_stop; Δn mod 3 gives the frame verdict.
- Example scenario: Stop codon at DNA 16–18 → wild-type 5 aa; C→T at position 1 → codon 1, slot 1, mutant 0 aa (nonsense); 1-base insertion between 6 and 7 → Δn = 1, every downstream codon changes, a 3-base insertion keeps the frame.

### gene-pool-and-selection-calculator
- Name: Gene pool calculator: Hardy-Weinberg and selection
- Topics: darwinian-framework
- Why: What are the allele and genotype frequencies of a population, and how fast does selection move the alleles?
- Equations:
  - p + q = 1
  - p = (2*N_AA + N_Aa)/(2*N)
  - q = (N_Aa + 2*N_aa)/(2*N)
  - N = (2*N_AA + N_Aa)/(2*p)
  - f_AA = p^2; f_Aa = 2*p*q; f_aa = q^2
  - Δp_rec = s*p*q^2/(1-s*q^2)
  - Δp_dom = -s*p*q^2/(1-s+s*q^2)
  - s = Δp/(q^2*(p + Δp))
  - p' = p + Δp
  - R = Var(N)/mean(N)
- Variables:
  - p, q — allele A, a frequencies — 1
  - N — individuals typed — 1
  - N_AA, N_Aa, N_aa — genotype counts — 1
  - f_AA, f_Aa, f_aa — expected genotype frequencies — 1
  - s — selection coefficient — 1
  - Δp, p' — frequency change, new frequency — 1
  - R — variance/mean of colony counts — 1
- Default solve: p, q from counts → f_AA/f_Aa/f_aa → Δp → p'; R vs 1 and mean(N).
- Example scenario: 600 individuals (240 AA, 280 Aa, 80 aa) → p = 0.633, q = 0.367, expected 241/279/81; deleterious recessive q = 0.10, s = 0.05 → Δp = +0.00045/generation, deleterious dominant p = 0.10 → Δp = −0.0041, about nine times faster; ten cultures, mean 10, variance 10 000 → R = 1000: mutations arose before plating.

### alignment-and-clock-calculator
- Name: Alignment and molecular clock calculator
- Topics: molecular-phylogenetics
- Why: How different are two sequences after an optimal alignment, and how long ago did they diverge?
- Equations:
  - S_ij = max(S_{i-1,j-1}+s(a_i,b_j), S_{i-1,j}+g, S_{i,j-1}+g)
  - S_00 = 0; S_i0 = i*g; S_0j = j*g
  - s(a_i,b_j) = match if a_i = b_j else mismatch
  - identity = n_match/n_aligned
  - c = 100*(1-identity)
  - c = k*t; t = c/k; k = c/t
- Variables:
  - a_i, b_j — residues compared — 1
  - match, mismatch, g — alignment scores — 1
  - S_ij — best score of prefixes — 1
  - n_match, n_aligned — identical, aligned columns — 1
  - identity — fraction of identical columns — 1
  - c — amino-acid change — %
  - k — clock rate of the protein — %/Myr
  - t — time since divergence — Myr
- Default solve: t from % change and protein rate; matrix, traceback, best score are intermediates.
- Example scenario: ACGT vs AGT, match +1, mismatch −1, gap −1 → best score 2, alignment ACGT/A−GT, 3 matches in 4 columns → c = 25 %; cytochrome c at k = 0.05 %/Myr → 500 Myr; fibrinopeptides change an order of magnitude faster → ten times younger.

### gwas-and-heritability-calculator
- Name: GWAS significance and heritability calculator
- Topics: sources-of-genetic-variability
- Why: Is a SNP association genome-wide significant, and how much of a trait's variance is still unexplained?
- Equations:
  - Z = beta/SE(beta)
  - P = 2*Phi(-|Z|)
  - H = -log10(P)
  - P_thr = alpha/m
  - H_thr = -log10(alpha/m)
  - h2 = V_G/V_P
  - V_P = V_G + V_E
  - V_G = h2*V_P; V_E = V_P*(1-h2)
  - V_captured = f_captured*V_G
  - missing = h2 - V_captured/V_P
  - f_captured = (h2 - missing)*V_P/V_G
- Variables:
  - beta, SE(beta) — SNP effect per allele copy, its standard error — cm
  - P, H — two-sided p-value, Manhattan height — 1
  - m, alpha — SNPs tested, genome-wide error rate — 1
  - V_G, V_P, V_E — genetic, phenotypic, environmental variance — m^2
  - h2 — broad-sense heritability — 1
  - f_captured — share of V_G the hits explain — 1
  - missing — unexplained share of V_P — 1
- Default solve: P, H from beta and SE; H_thr from alpha and m; missing-heritability block from V_G, V_P, f_captured.
- Example scenario: beta = 0.18 cm, SE = 0.06 cm → Z = 3.0, P = 0.0027, H = 2.57; m = 1e6 SNPs, alpha = 0.05 → line at H = 7.30, so the peak is real but not genome-wide; height V_P = 3.0e-3 m², V_G = 1.2e-3 m² → h2 = 0.40, hits explaining 30 % of V_G explain 12 % of V_P, leaving 28 % of V_P missing.

### immune-escape-simulator
- Name: Immune escape and genome economy simulator
- Topics: viruses
- Why: How fast does neutralising potency collapse as a variant circulates, and why is a viral genome so gene-poor?
- Equations:
  - F(n) = F0*(1+s_esc)^n
  - d_variant(n) = d_WT/F(n)
  - neutralisation at serum 1:d = 100/(1 + F(n)*d/d_WT)
  - rho = N_genes/L_genome; L_genome = N_bp*3.4e-10 m
- Variables (each moves a number in the output):
  - F0, s_esc — fold shift of first variant, fold gain per generation — 1 → moves d_variant(0), F(n), escape curve
  - n — generations circulating — 1 → moves curve end, % neutralisation
  - d — serum dilution (1:d) — 1 → moves % neutralisation
  - N_bp — genome length — bp → moves L_genome, rho
  - N_genes — coding genes — 1 → moves rho, genome-economy point
- Observable: escape curve F(n) and d_variant(n) vs the slide's fold shifts (4.4, 30.5), a % neutralisation bar for the chosen serum, and the virus's point on the log-log genome-size vs gene-count plot beside bacteria and Mimivirus.
- Example scenario: vaccinated sera neutralise wild type at 1:800; Omicron starts at F0 = 4.4, gains 2 % fold per generation for 30 generations → F = 8.0, d_variant = 100, and 1:800 serum now neutralises only 11 %; a 1e5 bp virus with 10 coding genes has 0.29 genes per Mb vs Mimivirus' 1.03, 3.5x denser.

### gene-drive-sweep-simulator
- Name: Gene drive sweep simulator
- Topics: ecosystem-engineering, designing-biology-and-governance
- Why: How fast does a conversion drive sweep a population, and how many generations to reach a target frequency?
- Equations:
  - t = (1+c)/2
  - Δp = c*p*(1-p)
  - p(n+1) = p(n) + c*p(n)*(1-p(n))   (c = 0 gives the Mendelian control)
  - p(n) = 1/(1 + ((1-p0)/p0)*e^(-c*n))
  - n* = (1/c)*ln(p_target*(1-p0)/(p0*(1-p_target)))
  - days = n*g_time
- Variables (each moves a number in the output):
  - c — conversion efficiency (HDR of the cut wild-type allele) — 1 → moves Δp/generation, the sweep
  - p0 — drive frequency at release — 1 → moves curve start, n*
  - n — generations after release — 1 → moves curve end, frequency read-out
  - g_time — generation time — days → moves day axis (10 days for Anopheles)
  - p_target — target frequency — 1 → moves n*, days read-out
- Observable: drive frequency vs generations and days with the c = 0 Mendelian control, max gain c/4, and read-outs n*, days to p_target, frequency at cage day 50 and day 200.
- Example scenario: c = 0.95, p0 = 0.02 → 97.5 % transmission; the closed form needs 6.4 generations to reach 0.90 (64 days at 10-day generations) but the discrete step crosses 0.90 at generation 8 (80 days), the same order as the Aqp3-GFP rise between day 50 and day 200.

### selection-search-simulator
- Name: Selection search simulator: laboratory evolution and the genetic algorithm
- Topics: laboratory-evolution, designing-biology-and-governance
- Why: How do mutation supply and selection strength set the pace of laboratory evolution, and why does a genetic algorithm still need mutation to explore?
- Equations:
  - d = log2(1/f); N = G/d
  - M = mu*G
  - fitness(n+1) = fitness(n) + s_sel*(mutations accepted at rate mu)
  - P(x_i) = f(x_i)/sum_j f(x_j)
  - p_mut = n_mut/N_genes
  - P_any = 1-(1-p_mut)^N_genes
  - N_space = 2^N_genes
  - offspring = one-point crossover after gene 4 + per-gene bit flip (seeded LCG, never Math.random())
- Variables (each moves a number in the output):
  - f — transferred fraction (0.01 in the LTEE) — 1 → moves d, transfers N
  - mu, s_sel — mutation rate per generation, fitness gain per accepted mutation — 1/generation, 1 → moves M(n), fitness curve and its saturation
  - G — generations — 1 → moves M(n) and both x-axes
  - p_mut — per-gene mutation probability — 1 → moves P_any, GA panel
  - N_genes — genes per chromosome (6 on the slide) — 1 → moves N_space, P_any
  - pop — population size — 1 → moves selection probabilities, GA best-fitness curve
- Observable: two panels — ALE (fitness saturating while M = mu*G climbs straight; generations per transfer, transfers needed) and GA (best fitness per generation, 2^N genotype space, share of offspring with a mutated gene, fittest candidate's selection probability).
- Example scenario: LTEE with f = 0.01 → d = 6.64 generations per transfer, 50 000 generations = 7 530 transfers; mu = 2.25e-3 gives 45 mutations in 20 000 generations and about 113 in 50 000; a 6-gene GA with p_mut = 1/6 spans 64 genotypes, 67 % of offspring carry a mutated gene, and the fittest of four candidates scored 12, 8, 5, 3 is copied with probability 12/28 = 43 %.

### planetary-pressure-simulator
- Name: Planetary pressure simulator: nitrogen, methane, biomass and extinction
- Topics: agriculture-and-planetary-cycles, biodiversity-and-mass-extinction
- Why: How large is the human perturbation of the nitrogen and methane budgets, and how far is the loss of species above the background rate?
- Equations:
  - m_TgN = n_N*M_N/1e12; M_N = 14.0 g/mol
  - dC/dt = E - C/tau; C_ss = E*tau
  - C(t) = C_ss + (C0-C_ss)*e^(-t/tau)
  - B_standing = P/lambda
  - r_bg = 2e-6 per yr
  - L_bg = r_bg*dt*100 %
  - F = L_obs/L_bg
- Variables (each moves a number in the output):
  - N_HB — Haber-Bosch nitrogen input — 1e9 mol/yr → moves anthropogenic N bar, its TgN/yr, 34 % share
  - E_ag — agricultural and waste methane — TgCH4/yr → moves burden curve, net growth
  - tau — methane lifetime — yr → moves C_ss, relaxation speed
  - C0 — initial methane burden — TgCH4 → moves curve offset
  - lambda — turnover rate of the animal sector — 1/yr → moves biomass bars (450 vs 2 Gt C)
  - L_obs, dt — observed species loss since 1500, interval used — %, yr → moves excess factor F, background loss
- Observable: three panels — nitrogen flux bars (1e9 mol/yr) with the anthropogenic share, the methane burden curve with net growth and the cut that halts it, and biomass bars plus cumulative extinctions against the dotted background line with F.
- Example scenario: 2017 budget (592 emissions, 571 sinks, tau = 9 yr) grows 21 TgCH4/yr; cutting 21 TgCH4/yr (3.5 % of emissions, 9.3 % of the 227 TgCH4/yr agriculture-and-waste source) halts growth, and halving emissions relaxes 5328 → 2664 TgCH4 within a decade; Haber-Bosch 3.3e9 mol/yr = 0.046 TgN/yr = 34 % of human-facilitated fixation; a 2.05 % mammal loss ≈ 20x the 0.10 % background over 500 years.

## Coverage and gaps

Every topic carries an interactive. The gene-pool calculator (counts → p, q → Hardy-Weinberg → Δp → p') and the alignment calculator (matrix → traceback → identity → c → t) chain equations and solve for more than one unknown, as do the gene-drive and planetary simulators. LUCA, the tree of life, de-extinction, breeding vs genetic engineering and the governance questions are conceptual and covered as text inside the simulations; the masked slide poll readouts must never be shown as data.
