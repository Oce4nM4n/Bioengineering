# origin-of-life — verification

## Errors

1. **theory-origin-of-life.json — every slide number cited is one higher than the printed slide number in the survey notes.**
   s-08 (header: pages p-43…p-48 carry footers 42…47) and s-09 ("48 — slide number printed on slide 48 (= page bio1 p-49)"; Miller 49, RNA world 50, Prøss 51, "Why did life develop?" 52, JWST search 53) both record printed slide = page − 1. The theory instead uses printed slide = page, so:
   "How, when and where did life start?" = printed **47**, theory says 48;
   "How has life shaped our planet?" (life as a geological force) = **48**, theory says 49;
   Miller = **49**, theory says 50 (figure caption + Miller paragraph);
   RNA world / 30S ribosome = **50**, theory says 51 (figure caption + list title);
   Prøss / autocatalysis = **51**, theory says 52 (equation caption + details);
   "Why did life develop?" = **52**, theory says 53;
   table row "Status: the theory the lecture develops (slides 49–53)" → should be **48–52**;
   RNA structural schematic "slides 60–61" → printed **59–60**.
   Why it matters: a student sent to "slide 50" for Miller lands on the RNA-world slide. Fix the numbers or cite slides by title.

2. **theory-origin-of-life.json, equation block captioned "Slide 52" + formulas-origin-of-life.json (bio1-f-origin-of-life-autocatalytic-growth, commonMistakes) — phosphate count mismatch.**
   The caption says "two phosphate centres per unit, **four** in the product chain" and the formula card says "the **four**-phosphate product chain is two units", but the product chain as typeset has only **three** P(=O)(O) centres: C(=O)–O–P(=O)(O)–O–P(=O)(O)–O–P(=O)(O)–O–C(=O). s-09's quantitative summary for slide 52 also says four phosphate centres in the chain. The LaTeX is missing one –O–P(=O)(O)– unit (or the two captions are wrong); as written the equation contradicts its own caption and the formula card.

3. **practice-origin-of-life.json, bio1-q-origin-of-life-2, part (c) — question asks the wrong way round.**
   Question: "how many **more** 13C atoms would a VPDB-standard sample with the same total carbon contain?" The standard contains **fewer**: 4.44×10^13 vs the inclusion's 5.12×10^13, i.e. 6.75×10^12 fewer. The answer text is right; reword the question to "how many fewer".

4. **examples-origin-of-life.json, bio1-e-origin-of-life-1, step 1 text and commonMistakes — "13C is 8.25 % heavier than 12C".**
   With the molar masses given in the same file (13.003 vs 12.000 g/mol) the figure is (13.003−12.000)/12.000 = **8.36 %**. (8.25 % is relative to average carbon, 12.011, not to 12C.) No downstream number changes; the results use the molar masses directly.

5. **examples-origin-of-life.json, bio1-e-origin-of-life-1, "alternatives" — "Work on a 1 mol basis instead of 100 g (0.0142 g and 0.9858 g)".**
   0.0142 g and 0.9858 g are a **1 g** basis. On a 1 mol-of-carbon basis (12.011 g) the masses are **0.1706 g of 13C and 11.84 g of 12C**. R is unchanged either way.

6. **examples-origin-of-life.json, bio1-e-origin-of-life-1, commonMistakes — "1.42/98.58 = 0.0144 gives +281 per mil instead of +183".**
   Correct value is **+281.8‰ ≈ +282 per mil** (0.0144035/0.0112372 − 1 = 0.28182).

7. **examples-origin-of-life.json, bio1-e-origin-of-life-2, step 6 text — "a slower, more error-prone replicator loses…".**
   Nothing in the given data (or the notes) makes A more error-prone; only the rate constants differ. Drop "more error-prone" or supply error-rate data.

8. **formulas-origin-of-life.json, bio1-f-origin-of-life-carbon-isotope-ratio, variables — unit of N(13C) and N(12C) is given as "molecules".**
   They are atom counts: unit should be **"atoms"** (or 1).

9. **theory-origin-of-life.json, "One-line takeaway" — "…**so** the origin of life can be pushed back to … the 4.1-Ga zircon with enriched 13C/12C".**
   Miller and the RNA world have no bearing on the zircon date; read literally the takeaway asserts life at 4.1 Ga, which the same file's "Classic errors" panel forbids ("A high 13C/12C ratio proves life" is listed as an error). Reword to "the earliest date the rock record allows for carbon processing".

10. **Consistency (minor, all files):** the lecturer is spelled "Prøss" in theory and formulas but "Proess" in examples-origin-of-life.json ("recognise") and practice-origin-of-life.json (bio1-q-origin-of-life-4, part d). Use one spelling.

## Checks passed

Re-derived every numeric claim (values below are what I get independently):

- **Formula card bio1-f-origin-of-life-carbon-isotope-ratio worked example:** R = 1.30/98.70 = **0.013171**; δ¹³C = (0.013171/0.0112372 − 1)×1000 = **+172.1‰**; +172‰ = +17.2 % over VPDB — correct.
- **Example bio1-e-origin-of-life-1 (100 g basis):** n(¹²C) = 98.58/12.000 = **8.215 mol**; n(¹³C) = 1.42/13.003 = **0.10921 mol**; R = 0.10921/8.215 = **0.013293** (second route: (1.42×12)/(98.58×13.003) = 0.0132934); f₁₃ = R/(1+R) = **0.013119** (1.312 atom %), f₁₂ = **0.986881**; δ = **+183.0‰**; N(¹³C) = 0.013119×2.5×10¹⁴ = **3.28×10¹² atoms**, N(¹²C) = **2.467×10¹⁴**; round trip 0.10921×13.003 = 1.420 g, 8.215×12.000 = 98.58 g; mass-route yield 1.2 mg×0.320 = 3.8×10⁻⁴ g C of 1.201 g C — same 3.2×10⁻⁴ fraction.
- **Formula card bio1-f-origin-of-life-autocatalytic-growth worked example:** k[S] = 0.50×1.0×10⁻³ = **5.0×10⁻⁴ s⁻¹**; t = ln(1000)/5.0×10⁻⁴ = **1.38×10⁴ s = 230 min = 3.84 h**; t₁ᐟ₂ = 0.6931/5.0×10⁻⁴ = **1.386×10³ s = 23.1 min**; 10 doublings × 23 min = 230 min — self-consistent.
- **Example bio1-e-origin-of-life-2:** r_A = **1.0×10⁻⁵ s⁻¹**, r_B = **2.25×10⁻⁵ s⁻¹**; t₁ᐟ₂,A = **6.93×10⁴ s = 19.25 h**, t₁ᐟ₂,B = **3.08×10⁴ s = 8.56 h**; t* = ln(10⁴)/1.25×10⁻⁵ = **7.37×10⁵ s = 8.53 d**; doublings of B = 2.25×10⁻⁵×7.37×10⁵/0.6931 = **23.9 ≈ 24**; back-substitution at t*: [A] = 1.59×10⁻⁵ = [B] = 1.59×10⁻⁵ mol/L; per-hour route: r_A = 0.036 h⁻¹, r_B = 0.081 h⁻¹, t* = 204.7 h — all consistent.
- **Example bio1-e-origin-of-life-3:** x(H₂) = 0.40/0.70 = **0.571**, x(minor) = **0.143** each; P = 0.70×8.314×300/0.0200 = **8.73×10⁴ Pa = 0.873 bar**; p(H₂) = **0.499 bar** (direct: 0.40RT/V = 4.99×10⁴ Pa); partial pressures sum to 0.873 bar; carbon budget 0.10 mol C → glycine ≤ **0.050 mol = 3.75 g**; recovered 1.2 mg = 1.60×10⁻⁵ mol → carbon share **3.2×10⁻⁴ = 0.032 %**; "about 3000× below the ceiling" = 3127× — correct.
- **Practice bio1-q-origin-of-life-2:** R = 1.28/98.72 = **0.012966**; δ = (0.012966/0.0112372 − 1)×1000 = **+153.9‰ ≈ +154**; N(¹³C) = 0.0128×4.0×10¹⁵ = **5.12×10¹³**; VPDB-equivalent (0.0112372/1.0112372)×4.0×10¹⁵ = **4.44×10¹³**; difference **6.75×10¹² ≈ 6.8×10¹²** (sign wrong in the question only, see Error 3).
- **Practice bio1-q-origin-of-life-4:** C = [A]₀+[S]₀ = **1.001×10⁻³ mol/L** conserved (S + A → 2A gives Δ[A] = +1, Δ[S] = −1); closed-vessel law [A]/(C−[A]) = ([A]₀/[S]₀)e^{kCt} verified by separation of variables; t = ln(998.0)/5.005×10⁻⁴ = **1.38×10⁴ s = 3.83 h**; doubling times **1.39×10³ s (23 min)** at the start and **2.77×10³ s (46 min)** at [A] = 5.0×10⁻⁴ with [S] = 5.01×10⁻⁴; constant-substrate approximation ln(500)/5.0×10⁻⁴ = **1.24×10⁴ s = 3.45 h**, i.e. 10 % short — correct.
- **Units:** no factor-of-1000 or 10⁶ errors found. k[S] carries s⁻¹ so all times come out in s; per-mil = dimensionless ratio × 1000; R, f₁₃, mole fractions correctly dimensionless; Pa/bar/m³ handled consistently (20.0 L = 2.00×10⁻² m³ with R = 8.314 J/(mol·K)).
- **Physics/chemistry:** pseudo-first-order autocatalytic law d[A]/dt = k[A][S] is the correct law for S + A → 2A; exponential solution valid only under constant [S] (stated); closed-vessel conservation and logistic growth correct; isotope sign logic consistent everywhere (¹²C preferentially fixed → residue enriched in ¹³C → positive δ); Miller spark chemistry (CH₄ → CH₃• + H•, H₂O → OH• + H•) correct; the 30S/Thermus thermophilus all-RNA catalytic centre and the 2′-OH (reactive/labile, helps polymerisation, bad for long-term storage) are correct.
- **Against the notes:** the abiogenesis/panspermia comparison and the "big picture" column markers, Miller's inputs/energy/products and 1953 Science citation, "Stanley L. Miller (1930–2007)", the chromatogram labels (Histidine, Lysine, "α-amino …", cm migration scale), 30S Thermus thermophilus with peptide-bond centre entirely RNA, the three RNA poll options and the four nucleobases/2′-OH/phosphate-backbone/single-folded-strand facts, Prøss's dynamic kinetic stability, Prigogine (1917–2003, Nobel 1977) and England's entropy production, slide 49's six bullets verbatim, the two charts (atmospheric pressure in bar, relative fraction of gases) credited to Catling et al. Science Adv. 2020, the geological column with "The big picture", 700 mm, "70 m", ~4 Ga oldest rocks, 4.1 Ga zircon, Bell et al. PNAS 2015, and the Webb/Perseverance slides are all supported by s-08…s-11.

## Not verifiable

- **Slide-52 phosphate count:** s-09 contradicts itself (quantitative line: "four phosphate centres in the autocatalysis chain"; figure description of the same panel: "two phosphate centres"), so only the internal mismatch with the typeset equation (Error 2) can be reported, not the true number.
- **Poll results:** all vote shares are masked placeholders (###.##%) on slides 57/58/60/61, so no share can be checked; the theory's "the second is the one the ribosome supports" is a claim of correctness, not a vote count.
- **Published δ¹³C of the Bell et al. 2015 inclusion** (≈ +34‰) is not in the notes; the module's +154, +172, +183‰ are constructed teaching values, so they cannot be checked against the source.
- **Not supported by the notes** (external knowledge, so not slide-attributed, but uncheckable here): the "weakly reducing N₂/CO₂ early atmosphere"; glycine, alanine and HCN as Miller products (the notes only give "several amino acids" and the Histidine/Lysine labels); "the range Miller actually ran at" (the 0.873 bar claim); the panspermia requirement "a route that survives radiation, heat, vacuum and time"; the "third agenda question" framing (no agenda list in s-08…s-11).
- **Printed slide numbers:** I can only compare the notes' statements with each other. s-08 and s-09 agree that printed slide = page − 1, which is what Error 1 rests on; confirming the deck's actual footer numbers needs the slide images.
