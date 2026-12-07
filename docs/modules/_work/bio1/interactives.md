# BIO1 — planned interactives

Already on the site, not repeated here: calculators `bio1-diffusion-time`, `bio1-membrane-capacitor`, `bio1-osmotic-pressure`; simulations `bio1-diffusion-vs-swimming`, `bio1-surface-to-volume`. Planned: four calculators, three simulations.

Topics deliberately left without an interactive: `origin-of-life` (Miller/RNA-world is an argument, C7; the only arithmetic, a 13C/12C ratio, is a one-step ratio better served by a quiz item) and `bioengineering-course` (course administration, counts only). `what-is-life` and `energy-and-dissipation` are covered by `bio1-free-energy-budget`; `water` by `bio1-capillary-rise`; `physical-constraints-and-biomimicry` by `bio1-flow-regimes` and `bio1-turing-pattern`.

## Calculators

### bio1-capillary-rise
- Name: Capillary rise calculator (Jurin's law)
- Topics: capillarity-and-flow, water
- Why: How narrow a tube must be to lift water a given height — exam Q4 / BIO1-12.
- Equations:
  h = 2γcosθ/(ρ g r₀)
  r₀ = 2γcosθ/(ρ g h)
  h = 4γcosθ/(ρ g d)
  γ = ρ g h r₀/(2cosθ)
- Variables:
  h — rise height — m
  γ — surface tension — N/m
  cos θ — contact angle factor — 1 (display unit: contact angle in °)
  ρ — liquid density — kg/m³
  r₀ — capillary inner radius — m
  d — capillary inner diameter — m (d = 2r₀)
  g — gravitational acceleration — m/s² (fixed constant, 9.81, not solved for)
- Example scenario: Water (γ = 0.073 N/m, ρ = 1000 kg/m³, g = 9.81 m/s², θ = 0°) must climb 100 m: r₀ = 1.5 × 10⁻⁷ m (0.15 µm), d = 0.30 µm — far narrower than any xylem, so capillarity alone cannot reach a redwood top.
- Equation network: Jurin's law rearranged for r₀ (default unknown), h, d, γ, ρ. Rejects r₀ > 2.7 mm (capillary length, Jurin fails), h ≤ 0, cos θ < 0 (non-wetting tube pushes water down), and names the missing input when the height is undetermined.

### bio1-poiseuille-flow
- Name: Pressure-driven flow calculator (Hagen–Poiseuille)
- Topics: capillarity-and-flow
- Why: How fast blood moves through a capillary of a given diameter under a given pressure drop — exam Q3 / BIO1-13.
- Equations:
  Q = π Δp d⁴/(128 η l)
  v = Q/A = Δp d²/(32 η l)
  A = π(d/2)²
  Re = ρ v d/η
  Δp = 128 η l Q/(π d⁴)
- Variables:
  Q — volume flow rate — m³/s
  v — mean flow speed — m/s
  A — tube cross-section — m²
  Δp — pressure drop along the tube — Pa
  d — tube inner diameter — m
  l — tube length — m
  η — dynamic viscosity — Pa·s
  ρ — fluid density — kg/m³
  Re — Reynolds number — 1
- Example scenario: Blood (η = 1 × 10⁻³ Pa·s, ρ = 1060 kg/m³) in a 5 µm capillary, 3000 Pa drop over 1 cm: Q = 4.6 × 10⁻¹⁵ m³/s, v = 2.3 × 10⁻⁴ m/s = 0.23 mm/s, about half the measured 0.5 mm/s; Re = 1.2 × 10⁻³, so laminar.
- Equation network: Poiseuille → area → mean speed → Reynolds regime check. Default unknown: v. Rearranges to Q, Δp, d. Rejects d ≤ 0, l ≤ 0, η ≤ 0; warns when Re > 10 (Poiseuille invalid) and flags the sheet's dimensionally wrong form v = Δp d/(32 η l).

### bio1-atp-budget
- Name: ATP and charge-separation energy budget
- Topics: electrostatics, energy-and-dissipation
- Why: How much ATP a body makes per day, and how many ATP molecules the energy stored in a charged membrane could pay for.
- Equations:
  E = intake × 4.184 kJ/kcal × f_ATP
  n_ATP = E/ΔG_ATP
  m_ATP = n_ATP M_ATP
  N_ATP = n_ATP N_A
  N_ATP = E_mem N_A/ΔG_ATP
  ΔG_ATP = E/N_ATP × N_A
- Variables:
  intake — daily energy intake — kcal/day
  f_ATP — fraction of intake spent on ATP — 1
  E — energy routed to ATP per day — kJ
  ΔG_ATP — free energy cost per mole ATP — kJ/mol
  n_ATP — moles ATP made per day — mol
  m_ATP — mass ATP made per day — g
  M_ATP — molar mass of ATP — g/mol
  N_ATP — ATP molecules — molecules
  E_mem — energy stored in the membrane charge separation — J (convert to kJ before dividing by ΔG_ATP)
  N_A — Avogadro constant — mol⁻¹ (fixed default 6.022 × 10²³)
- Example scenario: 2000 kcal/day, half to ATP: E = 4184 kJ/day, n_ATP = 139 mol, m_ATP = 7.1 × 10⁴ g = 70 kg/day (about 1400 times the 50 g body pool), N_ATP = 8.4 × 10²⁵ molecules/day. Membrane branch: E_mem = 6.8 × 10⁻¹⁵ J (from `bio1-membrane-capacitor`) with ΔG_ATP = 30 kJ/mol buys 1.4 × 10⁵ ATP molecules.
- Equation network: intake → E → n_ATP → m_ATP → N_ATP, plus E_mem → N_ATP; default unknown N_ATP (solvable for E, n_ATP, m_ATP, ΔG_ATP, E_mem, f_ATP, intake, M_ATP). Rejects negative intake, f_ATP outside 0–1, non-positive ΔG_ATP, and says which input is missing when N_ATP is asked for without a source energy.

### bio1-free-energy-budget
- Name: Gibbs free energy and entropy budget
- Topics: what-is-life, energy-and-dissipation
- Why: Is a reaction spontaneous at this temperature, and how much heat must a cell dump to stay out of equilibrium (the second-law question behind "life breaks no law").
- Equations:
  ΔG = ΔH − TΔS
  T = (ΔH − ΔG)/ΔS
  ΔS_universe = −ΔG/T
  Q_diss = T ΔS_universe = −ΔG
  ΔS_total = ΔS_life + Q_out/T_env ≥ 0
  Q_out ≥ −T_env ΔS_life
  crossover: T = ΔH/ΔS when ΔG = 0
- Variables:
  ΔG — free energy change — J/mol
  ΔH — enthalpy change — J/mol
  ΔS — entropy change — J/(mol·K)
  T — absolute temperature — K
  ΔS_universe — entropy produced — J/(mol·K)
  Q_diss — heat the cell must release at steady state — J/mol
  ΔS_life — entropy change inside the cell — J/(mol·K)
  ΔS_total — total entropy change, cell plus surroundings — J/(mol·K)
  Q_out — waste heat to the surroundings — J/mol
  T_env — surroundings temperature — K
- Example scenario: A reaction with ΔH = −120 kJ/mol and ΔS = −350 J/(mol·K) at 310 K: ΔG = −11.5 kJ/mol, ΔS_universe = +37.1 J/(mol·K), and at steady state the cell must release 11.5 kJ/mol as heat; the reaction stops being spontaneous above T = 343 K. Entropy budget: ΔS_life = −250 J/(mol·K) at T_env = 300 K needs at least 75 kJ/mol of waste heat (90 kJ/mol gives ΔS_total = +50 J/(mol·K)).
- Equation network: Gibbs → entropy production → heat release, plus the cell-plus-surroundings budget; default unknown ΔG (solvable for ΔS, T, ΔS_universe, Q_diss, ΔS_life, Q_out, T_env). Rejects T ≤ 0 K, mixed kJ and J, and states that a steady state is not a free-energy minimum.

## Simulations

### bio1-flow-regimes
- Name: Low-Reynolds-number transport and the ATP cost of swimming
- Topics: capillarity-and-flow, diffusion, physical-constraints-and-biomimicry
- Why: At what size and speed does inertia take over, and what does moving cost in ATP?
- Equations:
  Re = ρ u L/η
  F_drag = 6πηR u
  P = F_drag u
  ATP rate = P/ε_ATP
  t_wait ≈ d²/(2D)
- Variables:
  Re — Reynolds number — 1
  L — organism length — m
  R — organism radius — m
  u — swimming speed — m/s
  η — fluid viscosity — Pa·s
  ρ — fluid density — kg/m³
  D — diffusivity of the food — m²/s
  d — distance to the food — m
  ε_ATP — energy per ATP — J
  N_glucose — ATP per glucose — 1
- Parameters and what they move: L moves Re; u moves Re, drag power and ATP per second; η moves Re and drag; ρ moves Re; D moves the waiting time; d moves total ATP spent and the glucose-equivalent count; ε_ATP moves ATP per second; N_glucose (38) moves the glucose count.
- Example scenario: Bacterium R = 1 µm, u = 30 µm/s in water (ρ = 1000 kg/m³, η = 10⁻³ Pa·s), food D = 500 µm²/s, ε_ATP = 20 k_B T = 8.2 × 10⁻²⁰ J: Re = 6 × 10⁻⁵ (it cannot coast), P = 1.7 × 10⁻¹⁷ W = 207 ATP/s = 5.4 glucose molecules/s; reaching food 33 µm away takes 1.1 s and costs 228 ATP, so about 6 glucose molecules must be waiting at the destination.
- Model stated on the page; curve of Re and ATP rate against size over 0.1 µm to 1 m (many points), plus the current case.

### bio1-cell-tonicity
- Name: Cell tonicity simulator (swelling, turgor, lysis)
- Topics: osmosis
- Why: How fast and how far does a cell swell or shrink in a hyper-, iso- or hypotonic bath, and does it burst?
- Equations:
  Π = cRT
  dV/dt = L_p A RT (n_s/V − c_out)
  Π_in = n_s RT/V
  V_eq = n_s/c_out
  turgor P = Π_in − Π_out
- Variables:
  c_out — bath osmolarity — mol/m³
  n_s — internal solute amount — mol
  V — cell volume — m³
  V₀ — initial cell volume — m³
  V_max — volume the membrane or wall allows — m³
  A — membrane area — m²
  L_p — water permeability — m/s
  r — cell radius — m
  Π — osmotic pressure — Pa
  P — turgor pressure — Pa
- Parameters and what they move: c_out moves the volume trajectory and the turgor; n_s moves the internal osmotic pressure; L_p moves the time to equilibrium; r moves A and V and so the rate; V_max moves the lysis threshold.
- Example scenario: Cell r = 10 µm (V₀ = 4.19 × 10⁻¹⁵ m³, A = 1.26 × 10⁻⁹ m²), internal 500 mol/m³ (n_s = 2.09 × 10⁻¹² mol), L_p = 10⁻⁶ m/s (bare bilayer), wall limits V to 1.05 V₀. In pure water (c_out = 0) the cell swells to the wall limit, c_in falls to 476 mol/m³ and turgor reaches ≈ 1.2 MPa, reached within a few microseconds (t ≈ V₀/(L_p A ΔΠ)); in a 600 mol/m³ bath it shrinks to V_eq = n_s/c_out = 3.49 × 10⁻¹⁵ m³ = 0.83 V₀ with zero turgor. Can be inverted: given a target volume or turgor, solve for the bath osmolarity.

### bio1-turing-pattern
- Name: Turing pattern (reaction–diffusion) simulator
- Topics: diffusion, physical-constraints-and-biomimicry
- Why: How two coupled reactions with different diffusion rates make stripes and spots that diffusion alone would smooth away.
- Equations:
  ∂u/∂t = Du ∇²u − u v² + F(1 − u)
  ∂v/∂t = Dv ∇²v + u v² − (F + k)v
- Variables:
  Du — activator diffusivity — grid²/step
  Dv — inhibitor diffusivity — grid²/step
  F — feed rate — 1
  k — kill rate — 1
  u — activator concentration — 1
  v — inhibitor concentration — 1
- Parameters and what they move: Dv/Du moves the pattern wavelength and the instability threshold; Du moves the diffusion length scale; F moves whether a pattern forms at all; k moves the wavelength and spot-to-stripe shape; the initial seed amplitude moves how fast the pattern appears.
- Example scenario: Gray–Scott on a 128 × 128 grid, Du = 0.16, Dv = 0.08, F = 0.035, k = 0.062, deterministic seed (no Math.random()): a spotted pattern whose wavelength the tool measures in grid cells (order ten cells); raising Dv/Du to 1 erases the pattern and the field smooths to uniform, showing the threshold.
- Model stated on the page; outputs the final field plus a curve of peak count and peak-to-peak amplitude against time (hundreds of points), all measured from the computed field.
