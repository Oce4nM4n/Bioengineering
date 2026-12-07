# BIO6 — planned interactives

4 calculators, 4 simulations. All 10 topics get an interactive; `neural-networks-for-biology` and `model-training-and-validation` get two. C1, C3 and C4 chain 3+ equations and can be solved for more than one unknown. The ethics half of `quantum-computing-ethics-and-outlook` carries no numbers, so that topic's interactive covers the platform table.

### genome-information-calculator
- Name: Genome information and storage
- Topics: omics-and-big-data, ai-in-biology-framing
- Why: How much information does a genome hold, and how much disk does it need?
- Equations:
  - $H=-\sum_{i\in\{A,C,G,T\}} p_i\log_2 p_i$
  - $I = N\,H$
  - $S = I/8$
  - $N = I/H$
- Variables:
  - H — entropy per base — bits/base
  - p_i — base frequency (A, C, G, T) — 1
  - N — genome length — bases
  - I — information content — bits
  - S — storage size — bytes
- Example scenario: N = 3e9 bases, p = 0.25 each gives H = 2 bits/base, I = 6e9 bits, S = 750 MB (1.5 GB diploid). Chain: frequencies → H → I → S. Solved by default for S; also for H, I, N. Rejects frequencies that do not sum to 1, and says "missing: the four base frequencies" when H is undetermined.

### least-squares-fit-calculator
- Name: Least-squares fit of a screening model
- Topics: ml-foundations-and-methods, model-training-and-validation
- Why: Which straight line does least squares fit to these measurements, and how big is its error?
- Equations:
  - $\beta_1=\frac{\sum_i (x_i-\bar{x})(y_i-\bar{y})}{\sum_i (x_i-\bar{x})^2}$
  - $\beta_0=\bar{y}-\beta_1\bar{x}$
  - $\hat{y}_i=\beta_0+\beta_1 x_i$
  - $\mathrm{SSE}=\sum_i (y_i-\hat{y}_i)^2$
  - $\mathrm{RMSE}=\sqrt{\mathrm{SSE}/n}$
- Variables:
  - x̄, ȳ — feature and target means — 1
  - β0 — intercept — 1
  - β1 — slope — 1
  - ŷ_i — prediction — 1
  - SSE — residual sum of squares — 1
  - RMSE — root mean squared error — 1
  - n — sample count — 1
- Example scenario: (x, y) = (0.00, 0.10), (0.20, 0.30), (0.40, 0.60), (0.60, 0.70) gives β1 = 1.05, β0 = 0.11, ŷ(0.50) = 0.635, SSE = 0.0070, RMSE = 0.042. Chain: data → x̄, ȳ → β1 → β0 → ŷ → SSE → RMSE. Solved by default for β1; also for β0, ŷ, SSE, RMSE. Rejects n < 2 and reports "the features have no spread" when the x variance is 0.

### attention-calculator
- Name: Attention weights and head geometry
- Topics: transformers-and-attention, neural-networks-for-biology
- Why: Which position does this query attend to, and what does the head output?
- Equations:
  - $s_{ij}=q_i^{\top}k_j$
  - $z_{ij}=s_{ij}/\sqrt{d_k}$
  - $\alpha_{ij}=\exp z_{ij}/\sum_\ell \exp z_{i\ell}$
  - $\mathrm{out}_i=\sum_j \alpha_{ij} v_j$
  - $d_k=d_{model}/h$
- Variables:
  - q_i, k_j, v_j — query, key, value vectors — 1
  - d_k — dimension per head — 1
  - d_model — embedding width — 1
  - h — number of heads — 1
  - α_ij — attention weight — 1
  - out_i — attention output — 1
- Example scenario: q = (1,1), k1 = (2,0), k2 = (0,1), v1 = (2,0), v2 = (0,4), d_k = 2 gives scores 2 and 1, scaled 1.414 and 0.707, α = 0.670 / 0.330, out = (1.34, 1.32). Chain: d_model = 512, h = 8 → d_k = 64 → scaled logits → weights → output. Solved by default for α_1; also for α_2, out_i, d_k. Rejects d_model not divisible by h.

### structure-score-calculator
- Name: Structure accuracy and folding search space
- Topics: protein-structure-prediction, ai-in-biology-framing
- Why: What GDT does a predicted model score, and how big is the space a folder must search?
- Equations:
  - $P_d=\frac{1}{N}\sum_i \mathbb{1}(\|x^{model}_i-x^{exp}_i\|\le d)\times100$, d ∈ {1, 2, 4, 8} Å
  - $\mathrm{GDT}=(P_1+P_2+P_4+P_8)/4$
  - $n_d=\sum_i\mathbb{1}(\|\cdot\|\le d)$, $\mathrm{GDT}=(n_1+n_2+n_4+n_8)/(4N)\times100$
  - $N_{seq}(n)=20^n$, $N_{conf}(n)\approx3^n$
  - $t_{search}=N_{conf}\,t_{step}$, $n=\ln N_{conf}/\ln 3$, $n=(L-3)/3$
- Variables:
  - N — residues scored — 1
  - d — distance cut-off — Å
  - P_d, n_d — residues within d — %
  - GDT — global distance test — %
  - n — chain length — residues
  - N_seq, N_conf — sequences, conformations — 1
  - t_step — time per conformation — ns
  - t_search — brute-force folding time — years
- Example scenario: displacements 0.5, 1.5, 3.0, 6.0, 0.8, 2.5, 7.0, 1.2, 4.5, 9.0 Å over N = 10 give P = 20/40/60/90 % and GDT = 52.5. Panel B: 303 nt with one stop codon → n = 100, N_conf = 3^100 = 5.15e47, t_step = 1 ns → t_search = 1.6e31 years. Solved by default for GDT (Panel A) and t_search (Panel B); also for P_d, n_d, n, N_conf. Rejects N that disagrees with the number of displacements and negative distances.

### overfitting-lab-sim
- Name: Learning curves, early stopping and the generalisation gap
- Topics: model-training-and-validation, neural-networks-for-biology, ml-foundations-and-methods
- Why: At which epoch should training stop so the model still works on new data?
- Equations:
  - $\mathcal{L}(\theta)=\frac{1}{N}\sum_i (y_i-f_\theta(x_i))^2$
  - $\theta_{t+1}=\theta_t-\eta\nabla_\theta\mathcal{L}$
  - $t^*=\arg\min_t \mathcal{L}_{val}(t)$
  - $\mathrm{Gap}(t)=\mathcal{L}_{val}(t)-\mathcal{L}_{train}(t)$
- Variables:
  - η — learning rate — 1
  - epochs — passes over the training set — 1
  - hidden width — neurons per hidden layer — 1
  - noise σ — label noise — 1
  - t* — best epoch — 1
  - Gap — generalisation gap — 1
- Example scenario: an MLP on a noisy two-feature set. η (0.05 → 0.8) moves the final training loss and whether the curve oscillates; hidden width (4 → 64) moves the gap and the onset of overfitting; noise σ moves the gap; epochs moves t*. Outputs: training loss, validation loss, gap at t*, t*, test RMSE, parameter count; curves: training and validation loss against epoch, both computed from the model.

### diffusion-denoising-sim
- Name: Forward noising and the reverse denoising loop
- Topics: diffusion-and-generative-models, de-novo-design-and-therapeutics
- Why: How does a denoising model turn pure noise into a structure?
- Equations:
  - $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon$, $\bar\alpha_t=\prod_{s\le t}(1-\beta_s)$
  - $x_{t-1}=\frac{1}{\sqrt{\alpha_t}}\left(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)\right)+\sigma_t z$
  - $\mathcal{L}=\mathbb{E}\|\epsilon-\epsilon_\theta(x_t,t)\|^2$
  - $X_{t-1}\xrightarrow{RF}X_0\xrightarrow{inpaint(X_0,X_0+\epsilon)}X_{t-1}$
- Variables:
  - β_t — noise variance schedule — 1
  - T — number of timesteps — 1
  - e_θ — noise-prediction error — 1
  - σ_t — step noise scale — 1
  - ᾱ_t — cumulative signal — 1
  - x_t — sample at level t — 1
- Example scenario: a 1-D signal x_0(t) = sin(2πt). β_max (0.02 → 0.2) moves the SNR(t) curve and the final reconstruction error; T (100 → 1000) moves the step count and the error; e_θ (0 → 0.3) moves the final MSE; self-conditioning on/off moves the final error. Outputs: x_t along the trajectory, SNR(t), x̂_0 against x_0, final MSE — the same loop RFdiffusion runs for binders.

### quantum-circuit-sim
- Name: Circuit success probability and coherence budget
- Topics: quantum-computing-ethics-and-outlook
- Why: Is a 1000-qubit platform really able to run the circuit we need?
- Equations:
  - $\varepsilon=1-f_2$
  - $P_{circuit}\approx(1-\varepsilon)^D\approx e^{-\varepsilon D}$
  - $D\approx\ln(1/P_{circuit})/\varepsilon$
  - $N_{gates}=T_{coherence}/T_{gate}$
  - $P(0)=|\alpha|^2$, $P(1)=|\beta|^2$
- Variables:
  - f_2 — two-qubit gate fidelity — 1
  - ε — two-qubit error rate — 1
  - D — circuit depth — 1
  - P_circuit — success probability — 1
  - T_coherence — coherence time — µs
  - T_gate — gate time — ns
  - N_gates — gates per coherence window — 1
  - |α|², |β|² — readout probabilities — 1
- Example scenario: f_2 = 99.9 %, D = 10 000, T_coherence = 500 µs, T_gate = 10 ns give ε = 1e-3, P_circuit ≈ 4.5e-5 (one run in 22 000), N_gates = 5e4; |α| = √3/2 gives P(0) = 0.75. f_2 and D move P_circuit and the runs needed; T_coherence and T_gate move N_gates; |α| moves P(0).

### a375-kinetics-sim
- Name: Tumour growth and antibody-mediated killing
- Topics: de-novo-design-and-therapeutics
- Why: How fast does the untreated tumour grow, and does the binder stop it?
- Equations:
  - $A(t)=A_0 e^{t/\tau}$
  - $\tau=t/\ln(A(t)/A_0)$, $t_{1/2}=\tau\ln 2$
  - $dA/dt=(1/\tau-k)A$ once the binder is present
  - $R=c_{binder}V_{binder}/(c_{toxin}V_{toxin})$
- Variables:
  - A_0 — starting confluence — %
  - τ — e-folding time — h
  - t_1/2 — doubling time — h
  - k — kill rate — h^-1
  - R — binder:toxin molar excess — 1
  - A(t) — confluence — %
- Example scenario: the UTD control goes 100 % → 375 % in 66 h, so τ = 50 h and t_1/2 = 35 h, while the CAR-T arm falls to 55–65 %. τ moves the curve and the doubling time; k moves the post-treatment slope; R (1:10 → 10 against 1:5 → 5) moves the kill rate and the 66 h endpoint; A_0 moves the whole curve. Outputs: A(t), A(66 h), τ, t_1/2, net growth constant, growth cancelled in per cent.
