# osmosis — verification

## Errors

1. **practice-osmosis.json, id `bio1-q-osmosis-2`, answer part (c) — "the volume settles back" is wrong.**
   Urea diffuses into the cell and water follows, so the cell **swells**; it does not return to its starting volume. At equilibrium urea inside is at the outside concentration (300 mmol/L) but the trapped non-permeant solute stays inside, so the interior osmolarity stays *above* the medium's and water keeps entering (in a wall-less cell: swelling, then lysis). Correct statement: urea crosses in down its gradient, water follows in, the cell swells (may lyse); "iso-osmotic but not isotonic" means the medium **cannot** hold the cell's volume, not that the volume returns. (Standard reference: an iso-osmotic urea solution makes cells swell and lyse.)

2. **theory-osmosis.json, details block "Tonicity is not osmolarity" — same error.**
   "…the urea diffuses in, the water follows it, and the cell's volume settles back." Replace "settles back" with: "the cell swells (and in a cell with no wall can lyse), because the non-permeant solute trapped inside keeps pulling water in."

3. **practice-osmosis.json, id `bio1-q-osmosis-2`, solutionSteps[2] (the "non-permeant:" line) — wrong comparison.**
   "A: 150 mmol/L NaCl, B: 0 mmol/L" sets a molarity beside a particle concentration. The interior is 300 mmol/L **of particles**; solution A's non-permeant osmolarity is also 300 mmol/L (150 mmol/L NaCl × 2 ions). Should read: "non-permeant: A: 300 mmol/L of particles (150 mmol/L NaCl), B: 0". As printed it reads as if A were hypotonic, contradicting the next step (A: ΔV = 0).

4. **formulas-osmosis.json, id `bio1-f-osmosis-solute-fraction`, workedExample question — density unit error.**
   "100 mL of water (density 1.00 kg/m³)". Water is 1000 kg/m³ (1.00 g/mL); 1.00 kg/m³ is 10³ too small. The steps use 1.00 g/mL correctly, so the question text is the error.

5. **formulas-osmosis.json, id `bio1-f-osmosis-u-tube`, assumptions — two problems.**
   (a) "The tube is closed and rigid, so the liquid volumes do not change appreciably" contradicts the next assumption ("Both arms are open to the atmosphere") and is wrong on its own terms: the liquid volumes change by exactly the volume crossing the membrane — that is the displacement the tube measures. A U-tube is open at both ends and closed only at the base by the membrane.
   (b) Π = ρgΔh requires the two arms to have the **same** density (or that the density difference be neglected). The correct balance is Π = ρ_s·g·h_s − ρ_w·g·h_w, so the card's advice to use the solution's density (1202 vs 1000 kg/m³ for brine) is not the fix; it turns the 20 % density difference into a 20 %-scale error. State the equal-density assumption instead.

6. **theory-osmosis.json, table + caption "The two cell figures on slide 47 read as one table" — not supported by the slide.**
   s-08 (p-47, Figure 3) records the slide's plant-cell panels as: hypotonic = angular box-like wall with **smaller** blue interior, isotonic = round ballooned cell with **larger** blue interior; the flux-arrow labels are illegible. The table's plant-cell column (hypotonic: "vacuole swells, wall is pushed out"; isotonic: "flaccid: no turgor pressure") is correct biology but does not match the drawing as recorded. Present the table as the correct biology, not as a reading of the slide figures.

7. **theory-osmosis.json, list item "Counting particles, not formula units" — mis-attribution.**
   "on the slide c is already the dissolved-particle concentration": s-08 records that slide 47 defines **no** symbols; "c is the concentration of dissolved particles" comes from the exercise sheet (ex1 p-4). The same theory file states this correctly in the equation caption.

8. **theory-osmosis.json, paragraph 4 and details "Where the ideal-gas form really comes from" — symbol collision on V_w.**
   The theory writes Π = −(RT/V_w)·ln x_w, where V_w must be the solvent **molar** volume (m³/mol) for the units to close; formulas-osmosis.json and practice-osmosis.json use V_w for the volume of solvent (m³) with V̄_w = n_w/V_w. Use V̄_w in the theory (as the formula card's rearrangement note does).

## Checks passed

Re-derived independently (every numeric claim in the three part files):

- Saturated NaCl (theory table + `bio1-f-osmosis-ideal`): 1.202 kg/L → 1202 g; 0.263 × 1202 = 316.1 g NaCl; 316.1/58.44 = 5.41 mol/L; ×2 = 10.8 mol/L = 1.08e4 mol/m³; Π = 1.08e4 × 8.314 × 298 = 2.68e7 Pa = 27 MPa = 265 atm (÷1.013e5). Mistake values all check: T = 25 → 2.2 MPa; omit i → half; count particles *and* apply i = 2 → 54 MPa; mol/L with R in J/(mol·K) → factor 1000.
- `bio1-f-osmosis-u-tube` worked example: 1000 × 9.81 × 0.253 = 2.48e3 Pa; cRT = 1.00 mol/m³ × 8.314 × 298 = 2.48e3 Pa (consistent).
- `bio1-f-osmosis-solute-fraction` worked example: n_w = 100/18.02 = 5.55 mol; n_s = 10.0/180.16 = 0.0555 mol; x_w = 0.99010; ln x_w = −0.009949; V_w = 1.00e-4 m³; Π = (8.314 × 298 × 5.55/1.00e-4) × 0.009949 = 1.37e6 Pa; dilute cRT = 555 × 8.314 × 298 = 1.38e6 Pa → 0.5 % apart (claim "within 1 %" ✓).
- Example 1: 5.5/58.44 = 94.1 mol/m³; particles 2 × 94.1 + 5.0/180.16 × 1000 = 27.8 → 216 mol/m³; Π = 216 × 8.314 × 310 = 5.57e5 Pa = 5.5 atm; Π_cell = 300 × 8.314 × 310 = 7.73e5 Pa; Δ = −2.16e5 Pa (hypotonic, water leaves ✓); drop glucose 27.8 × 8.314 × 310 = 7.17e4 → Π = 4.85e5 Pa; mistake case (no dissociation) 121.9 mol/m³ → 3.14e5 Pa.
- Example 2: 1005 × 9.81 × 0.415 = 4.09e3 Pa; c = 4.09e3/(8.314 × 298) = 1.651 mol/m³ = 1.65 mmol/L; KCl = 0.826 mmol/L; back-substitution 2 × 0.826 × 8.314 × 298 = 4.09e3 Pa; at 310 K Π = 4.26e3 Pa → Δh = 0.432 m = 43.2 cm (also 41.5 × 310/298 = 43.2).
- Example 3: Π_in = 7.73e5, Π_out = 6.44e5, Δ = 1.29e5 Pa; V_0 = (4/3)π(2e-6)³ = 3.351e-17 m³; n_s = 1.005e-14 mol; V_f = (300/250)V_0 = 4.021e-17 m³; r_f = (3V_f/4π)^(1/3) = 2.125 µm (cross-check 2.0 × 1.2^(1/3) = 2.125 ✓); ΔV = 6.70e-18 m³ → n_w = 3.72e-13 mol → N = 2.24e11; cell initially 1.12e12 water molecules, influx 20 % ✓.
- Practice 1: 0.90 g/100 mL = 9.0 g/L = 0.1540 mol/L = 154 mol/m³; ×2 = 308; Π(310 K) = 7.94e5 Pa = 7.84 atm; Π(298 K) = 7.63e5 Pa; drop 3.9 % ✓.
- Practice 2 numbers: c_A = 2 × 150 = 300, c_B = 300, interior 300 mmol/L; Π = 300 × 8.314 × 298 = 7.43e5 Pa both sides ✓.
- Practice 3: Π = 500 × 8.314 × 298 = 1.24e6 Pa ✓; derivation algebra sound (μ_w = μ° + RT ln x_w + V̄_w P; solution side at P + Π; ln x_w = −ln(1 + n_s/n_w) ≈ −n_s/n_w; n_w cancels; V_w ≈ V → cRT).
- Practice 4: Π_out(400) = 9.91e5, Π_in(300) = 7.43e5, Δ = 2.48e5 Pa; hypotonic 100 mmol/L → 2.48e5 Pa ✓.
- Units: mol/m³ with R in J/(mol·K) → Pa everywhere; mmol/L ≡ mol/m³ used correctly; ρgΔh → kg/m³·m/s²·m = Pa; mole-fraction form → J/(mol·K)·K·mol/m³ = Pa; cm→m and L→m³ conversions all correct.
- Physics: Π = cRT is the right law (van 't Hoff i = 2 for NaCl, 1 for glucose); tonicity defined by non-permeant solutes only; water moves toward higher non-permeant concentration; plasmolysis/haemolysis directions correct; "hypertonic" refers to the medium relative to the cell; ideal brine answer (2.7e7 Pa) is an overestimate at 5.4 mol/L (effective i < 2) ✓.
- Against source: slide 47's equations "p = (n/V) RT" and "Π = c RT (for ideal solution)", the "M"/"Membrane" U-tube labels and three-stage sequence, the RBC panel labels and morphologies, the "Osmosis and Turgor Pressure in Plant Cell" title with its three captions, the red "Question 3" call-out, and the absence of slide-side symbol definitions all match s-08. Exercise-sheet constants (R = 8.314 J/(mol·K), N_A = 6.02e23) and Q3a givens (26.3 % w/w, 1.202 kg/L, 58.44 g/mol, two ions per unit, "one or two significant figures is all that is expected") match s-14.

## Not verifiable

- Exact wording of the quoted key message under slide 47: s-08 records only a paraphrase ("Osmosis is a major physical force for life; osmotic pressure obeys the same form as ideal-gas pressure"), so the verbatim quotation ("…for life has to deal with… can be calculated like the pressure of an ideal gas") cannot be checked.
- "Three routes earn marks" for Q3b (salt-in, glycine betaine, pumping ions out) and the class-poll claim (osmosis ranked by speed among transport mechanisms): neither appears in s-08/s-14 — the notes record only the bare "Question 3" call-out and "3b) … Discuss how microorganisms … can cope".
- Direction of water movement under the slide's red-blood-cell panels and the plant-cell flux-arrow labels: illegible at slide resolution per s-08, so the table's directions are standard biology, not read from the slide.
- Real van 't Hoff factor of saturated brine (~1.8–1.9) and plasma osmolarity (~290 mmol/L, used in example 1's "verification"): not in the notes; standard reference values used only as caveats.
