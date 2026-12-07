# BIO5 - interactives (2 calculators, 4 simulations; all topics covered)

### calc-batch-growth
- Name: Batch growth and cell-factory sizing
- Topics: growth-kinetics, applications-and-hazards
- Why: How long must a culture run, at what inoculum, and what titre results? Solves N_0 by default (also N, t, mu, g, n); rejects g<=0, N_0<=0, t<t_0.
- Equations:
  - mu = 0.693/g
  - N = N_0 e^{mu(t-t_0)}
  - N_0 = N e^{-mu(t-t_0)}
  - t = t_0 + ln(N/N_0)/mu
  - n = ln(N/N_0)/ln2 = mu(t-t_0)/ln2
  - g = 0.693/mu
  - P = Y_{P/X} N
- Variables:
  - mu - growth rate - h^-1
  - g - generation time (min typed) - h
  - N, N_0 - density now / at t_0 - cells/mL
  - t, t_0 - elapsed / reference time - h
  - n - doublings - 1
  - P, Y_{P/X} - titre / yield per cell - g, g/cell
- Example scenario: N = 1e9 cells/mL at t = 9.97 h; g = 60/30/20 min -> mu = 0.693/1.386/2.079 h^-1, N_0 = 1e6/1e3/1 cells/mL. Yeast: N_0 = 1e8, g = 0.5 h, t = 6 h -> N = 4.1e11, P = 8.19 g.

### calc-molecular-clock
- Name: rRNA molecular clock and divergence time
- Topics: microbial-taxonomy, evolution-and-gene-transfer
- Why: How long ago did two lineages split, from their rRNA difference? Chain D, L -> d -> t; solves t by default (also d, r); rejects D>L, r<=0.
- Equations:
  - d = D/L
  - d(%) = 100 D/L
  - t = d/(2r)
  - r = d/(2t)
- Variables:
  - D - differing positions - 1
  - L - aligned length - 1
  - d - divergence per site (show %) - 1
  - r - 16S clock rate - subs/site/yr
  - t - time since split (show Myr) - yr
- Example scenario: 900-nt 16S alignment, 12 differences -> d = 0.0133; r = 1.2e-9 subs/site/yr -> t = 5.6e6 yr = 5.6 Myr. One-sided (vs outgroup): t = d/r = 11.1 Myr.

### sim-biofilm-limits
- Name: Biofilm diffusion limits and the anoxic core
- Topics: biofilms
- Why: How deep into a biofilm does oxygen reach, and what makes the core anoxic and slow-growing?
- Equations:
  - D_eff = D phi_EPS
  - C(x) = C_0 exp(-x sqrt(k/D_eff))
  - x_p = sqrt(D_eff/k) ln(C_0/C_thr)
  - t_cross = L^2 / D_eff
  - mu(x) = mu_max C(x)/C_0
- Variables:
  - L - thickness -> anoxic fraction, t_cross - um
  - D - diffusivity in water -> x_p, t_cross - m^2/s
  - phi_EPS - EPS matrix factor -> D_eff, x_p - 1
  - k - first-order O2 uptake -> x_p - 1/s
  - C_0, C_thr - surface O2, threshold -> x_p - uM
  - x_p - penetration depth - um
  - mu(x) - local growth rate - h^-1
- Example scenario: L = 100 um, D = 1.0e-9 m^2/s, phi = 0.5 -> D_eff = 5.0e-10 m^2/s, t_cross = 20 s (L = 500 um: 500 s). k = 0.05 1/s, C_0 = 250 uM, C_thr = 10 uM -> x_p = 322 um, 36 % of a 500 um slab anoxic.

### sim-resistance-kill
- Name: Resistance: mutation supply, selection sweep, kill curve
- Topics: evolution-and-gene-transfer, antibiotics-and-resistance
- Why: How fast does a rare resistance mutation appear and sweep a culture, and how much does the drug kill?
- Equations:
  - n = t/g = mu_g t/ln2
  - M = N mu
  - p_t/(1-p_t) = p_0/(1-p_0) e^{(s-1) mu_g t}
  - p_t = p_0 E/(1-p_0+p_0 E), E = e^{(s-1) mu_g t}
  - t_50 = ln[(p_t(1-p_0))/(p_0(1-p_t))]/((s-1) mu_g)
  - R = log10(N_0/N_t) ; N_t = N_0 10^{-k t} ; k = R/t
  - f_p = N_regrow/N_measured
- Variables:
  - mu - mutation rate /cell /gen -> M - 1
  - N - population size -> M - cells
  - s - fitness ratio res./sens. -> sweep speed - 1
  - mu_g - growth rate -> sweep speed - h^-1
  - p_0 - initial resistant fraction -> t_50 - 1
  - t - elapsed time -> p_t - h
  - n, M - generations, new mutants - 1, cells
  - N_0, N_t - CFU before / after drug -> R - CFU
  - k - kill rate -> R, N_t - h^-1
  - f_p - persister fraction - 1
- Example scenario: p_0 = 1e-6, s = 1.5, mu_g = 0.5 h^-1 -> p_t = 1.2e-5 at 10 h, 50 % resistance at 55.3 h; mu = 1e-8, N = 1e8, g = 20 min -> M = 1 mutant/gen, n = 72 in 24 h. Kill: log10 CFU 8.0 -> 5.35 by 5 h -> R = 2.65 logs (450-fold), plateau 5.4; 12 of 40 cells regrow -> f_p = 0.30.

### sim-methane-budget
- Name: Methane budget: methanogenesis vs methanotrophy
- Topics: carbon-and-climate, microbial-metabolism
- Why: How much methane from wetlands, rice paddies and ruminants reaches the atmosphere when methanotrophs are present, and what does methanogenesis pay?
- Equations:
  - dC_s/dt = P - v_max f_O2 C_s/(K + C_s) - k_esc C_s
  - k_esc C_s^2 + (k_esc K + v_max f_O2 - P) C_s - P K = 0 (steady state C_s)
  - E = k_esc C_s ; f_ox = 1 - E/P
  - Delta G = -n F Delta E; CO2 + 4 H2 -> CH4 + 2 H2O: n = 8, Delta E = 0.17 V, F = 96.485 kJ/V/mol -> -131 kJ/mol CH4
- Variables:
  - P - CH4 production rate -> E - kg CH4/ha/yr
  - v_max - max methanotroph uptake -> f_ox - kg CH4/ha/yr
  - f_O2 - oxygen availability -> scales v_max - 1
  - K - half-saturation CH4 -> f_ox - kg CH4/ha
  - k_esc - escape rate constant -> E - 1/yr
  - C_s - CH4 in source pool - kg CH4/ha
  - E - escaped CH4 flux - kg CH4/ha/yr
- Example scenario: Paddy P = 200 kg CH4/ha/yr, v_max = 600, K = 20, k_esc = 1.0 1/yr, f_O2 = 1 -> C_s = 9.3 kg/ha, E = 9.3 kg CH4/ha/yr (95 % oxidized); drained, f_O2 = 0.1 -> E = 147 kg CH4/ha/yr (26 % oxidized).

### sim-community-diversity
- Name: Diversity, rarefaction and plate count anomaly
- Topics: microbial-planet, omics-and-microbiomes
- Why: How many taxa does a sequencing sample see, how diverse is the community, and what fraction is culturable?
- Equations:
  - p_i = (1 - r) r^{i-1}, sum p_i = 1
  - H = -sum p_i ln p_i ; H_max = ln S ; E = H/H_max
  - S_obs(n) = sum_i [1 - (1-p_i)^n]
  - f_1 = sum_i n p_i (1-p_i)^{n-1} ; f_2 = sum_i C(n,2) p_i^2 (1-p_i)^{n-2}
  - S_Chao1 = S_obs + f_1^2/(2 f_2) ; F = 1/f_cult
- Variables:
  - S - number of taxa -> H_max, richness - 1
  - r - dominance ratio -> H, evenness - 1
  - n - sequencing depth (reads) -> S_obs - 1
  - f_cult - culturable fraction -> F - 1
  - H - Shannon index - 1
  - S_obs, S_Chao1 - observed, estimated richness - 1
  - F - plate count anomaly - 1
- Example scenario: S = 12, r = 0.5 -> H = 2.08, H_max = ln 12 = 2.48, E = 0.84; n = 1000 reads -> S_obs = 10.1, Chao1 = 11.1; f_cult = 1 % -> F = 100 (99 % unculturable).
