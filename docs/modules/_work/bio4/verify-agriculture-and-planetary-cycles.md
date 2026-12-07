# agriculture-and-planetary-cycles — verification

Base path for the four part files: `src/bio4/parts/`. Source notes: `docs/modules/_work/bio4/s-14.md`.

## Errors

**1. `formulas-agriculture-and-planetary-cycles.json` — id `...-methane-one-box-budget`, workedExample answer (and step 4): wrong number.**
The answer says halving emissions "relaxes the burden from 5328 to 2664 TgCH₄ in about a decade". With C(t) = 2664 + (5328 − 2664)e^(−t/9), after one lifetime (t = 9) the burden is 2664 + 2664·0.3679 = **3644 TgCH₄**, not 2664. 2664 TgCH₄ is the new steady state, approached asymptotically. Correct statement: 63 % of the gap closes within one lifetime (the step text says this), the burden reaches ≈3644 TgCH₄ after 9 yr and only tends to 2664 TgCH₄. Step 4 ("63 % of the fall happens within one lifetime") is correct; the answer line contradicts it.

**2. `examples-agriculture-and-planetary-cycles.json` — id `...-1`, commonMistakes[1]: wrong exponent.**
"Dropping the kg-to-g or g-to-Tg factor, which makes the answer 10³ or 10⁹ times too large." Dropping the kg→g factor gives 10³; dropping the g→Tg (10¹² g/TgN) factor gives **10¹²** times too large (0.096 → 9.6 × 10¹⁰ TgN yr⁻¹), not 10⁹. This is exactly the factor-of-1000 class of error the check is meant to catch.

**3. `examples-agriculture-and-planetary-cycles.json` — id `...-1`, commonMistakes[0]: over-generalised ratio.**
"each of those bundles several fluxes and is about 500 times the biggest single arrow". Only 125 TgN is ≈525× the 17.0 × 10⁹ mol N yr⁻¹ arrow. The others: 35 → 147×, 45 → 189×, 57 → 240×, 69 → 290×, 85 → 357×. Correct: "each is far larger than any single arrow, from ≈150× (35 TgN) to ≈525× (125 TgN)".

**4. `formulas-agriculture-and-planetary-cycles.json` — id `...-methane-one-box-budget`, assumptions[2]: unsupported tolerance.**
"Printed budget figures are separately rounded, so the imbalance holds to about +/- 10 TgCH₄/yr." The printed ranges (emissions 572–614, sinks 540–583) allow E − S anywhere from **−11 to +74 TgCH₄ yr⁻¹**, so the rounding tolerance is of order tens of Tg, not ±10; ±10 cannot absorb the 592 − 571 = 21 versus the printed +56 gap (35 TgCH₄ yr⁻¹). Correct: quote the printed ranges, or state the tolerance as roughly ±30–40 TgCH₄ yr⁻¹.

**5. `theory-agriculture-and-planetary-cycles.json` — nitrogen figure caption: contradicts the survey note; the width claim is false.**
Caption: "Arrow thickness is proportional to the flux: marine denitrification (17.0) is the heaviest arrow, crop-plant N-fixation (1.8) the lightest." (a) The notes (p-80 figure) say the slide renders "the marine denitrification arrow is the widest/heaviest, **Haber-Bosch the smallest**", while the printed values make crop-plant fixation (1.8) the smallest number. The ordering by value is right, the statement about the slide's rendering is not what the notes record — reconcile against the slide. (b) In the embedded SVG the stroke widths are 1.4 px (1.8), 1.7 (3.3), 2.0 (4.9), 2.4 (7.9), 2.7 (9.7), 2.8 (10.0), 3.0 (11.1), 3.6 (17.0): a 9.4× flux range drawn as a 2.6× width range, i.e. compressed (~√-like), not proportional. Say "ordered by flux (widths exaggerated for legibility)".

**6. `practice-agriculture-and-planetary-cycles.json` — id `...-2`, solutionSteps[3]: mechanism stated backwards.**
"Partial anoxia leaves too little electron acceptor to run the pathway past N₂O." NO₃⁻ *is* the electron acceptor; if it were scarce denitrification would stop earlier, not at N₂O. N₂O accumulates when the supply of electron donor (C) and the degree of reduction are insufficient to carry N₂O on to N₂ (and where O₂ re-oxidises or inhibits N₂O reductase). Correct: "partial anoxia gives too little reducing power (electron donor) to reduce N₂O further to inert N₂, so N₂O escapes."

**7. `theory-agriculture-and-planetary-cycles.json` — first paragraph vs last paragraph: slide ordering inconsistent.**
"Two slides earlier agriculture appears as a ladder of bioengineering technologies" contradicts the closing paragraph "The next slide asks how to feed 10 billion people by 2050 … Every technology on that maturity map sits downstream of this one". Per the notes, the technologies map (p-82) comes *after* the nitrogen (p-80) and methane (p-81) slides. Fix: "the next slide" / "one slide later".

**8. `examples-agriculture-and-planetary-cycles.json` — id `...-3`, commonMistakes[2]: wrong factor.**
"the demand comes out roughly eight times too small" if you use 1 mol O₂ per mol of algae instead of per mol of C. The factor is 106/16 = **6.6** (≈7), not 8 (n_O₂ would be 8.0 × 10⁶ instead of 5.3 × 10⁷ mol O₂ yr⁻¹).

**9. `theory-agriculture-and-planetary-cycles.json` — methane table: printed sources do not add to the printed total, and the file does not say so.**
227 + 194 + 108 + 39 + 28 = **596 TgCH₄**, not the printed "Total emissions 592" (sinks do add: 531 + 40 = 571). A student who sums the table hits a 4 TgCH₄ discrepancy. The "Classic errors" note explains the 21 vs 56 gap but not the 596 vs 592 gap; add one clause.

**10. `theory-agriculture-and-planetary-cycles.json` — methane "Classic errors" note: the anthropogenic list is not exhaustive.**
"the anthropogenic sources are agriculture and waste (227) and fossil fuel production and use (108)" omits biomass and biofuel burning (28 TgCH₄), which is also largely anthropogenic. The slide's own note (in the notes) names "Fossil fuel production and use, and waste" as the majority of anthropogenic emissions, not an exhaustive list. Soften to "the two largest anthropogenic sources" / "the sources to target first".

## Checks passed

Re-derived independently (mass → mol route and reverse, plus a second route per quantity):

- N flux table vs notes: 7.9, 11.1, 9.7, 3.3, 1.8, 4.9, 10.0, 17.0, 4.0 ×10⁹ mol yr⁻¹ — all nine match the survey exactly; 9.7 > 7.9 ✓; 9.7/1.8 = 5.39 ("over five times") ✓; 17.0 is the largest ✓.
- 1 Tg N = 10¹² g ÷ 14 g mol⁻¹ = 7.14 × 10¹⁰ mol N ✓; 125 TgN yr⁻¹ = 8.93 × 10¹² mol N yr⁻¹ ✓; ÷17.0 × 10⁹ = 525× ✓; ÷3.3 × 10⁹ = 2706× ("2700") ✓.
- Cross-check of the printed arrows against literature magnitudes (independent of the slides): 3.3 × 10⁹ mol N = 46 Tg N yr⁻¹ (global Haber–Bosch N), 9.7 × 10⁹ = 136 Tg N yr⁻¹ (global fertiliser N), 1.8 × 10⁹ = 25, 17.0 × 10⁹ = 238 Tg N yr⁻¹ (marine denitrification) — all plausible, so the mol→Tg route and the 14 g mol⁻¹ factor are right.
- 3.3/9.7 = 34 % ✓; (9.7 − 3.3)/9.7 = 66 % ✓.
- Methane budget: 592 − 571 = +21 TgCH₄ yr⁻¹ ✓ (≠ the printed +56, correctly flagged as separately rounded); 21/592 = 3.5 % ✓; 227/592 = 38 % ✓; 21/227 = 9.3 % ✓; 531 + 40 = 571 ✓; 1 − e⁻¹ = 0.632 ("63 %") ✓; 9 ln 2 = 6.24 ("6.2 yr") ✓; 1000 ln 2 = 693 yr ✓; 1 − e⁻² = 0.865 ("86.5 %") ✓.
- One-box numbers: 592 × 9 = 5328 ✓; 296 × 9 = 2664 ✓; 227 × 9 = 2043 ✓; 136.2 × 9 = 1225.8 ✓; C(0) = 2043 ✓; C(9) = 1225.8 + 817.2e⁻¹ = 1526.5 (1526) ✓; C(18) = 1336.4 (1336) ✓; fractions 0.6 + 0.4e⁻¹ = 0.747 ✓ and 0.6 + 0.4e⁻² = 0.654 ✓; realised reduction 517 TgCH₄ = 63 % of 817 ✓; 2043/9 = 227 ✓.
- Example 1: 6.0 × 10⁵ cropped ha ✓; 9.6 × 10⁷ kg = 9.6 × 10¹⁰ g ✓; 6.857 × 10⁹ mol N yr⁻¹ ✓; 0.096 TgN yr⁻¹ ✓; ratios 2.08 and 0.707 ✓; 35 % loss → 2.40 × 10⁹ mol ✓; per-hectare route 1.143 × 10⁴ mol ha⁻¹ ✓; arrows in mass: 3.3 × 10⁹ mol → 0.046 TgN, 9.7 × 10⁹ → 0.136 TgN, ratios unchanged ✓; 96 000 t N yr⁻¹ ✓.
- Example 3: 1.12 × 10⁵ kg → 8.0 × 10⁶ mol N yr⁻¹ ✓; Redfield 106/16 = 6.625 → 5.30 × 10⁷ mol C yr⁻¹ = 636 t C yr⁻¹ ✓; 1 mol O₂ per mol C → 1.696 × 10⁹ g = 1696 t O₂ yr⁻¹ ✓; mass route 636 t C × 32/12 = 1696 t O₂ ✓; V = 1.6 × 10⁷ m³ = 1.6 × 10¹⁰ L ✓; inventory 8 mg L⁻¹ → 1.28 × 10⁸ g = 128 t O₂ ✓; 1696/128 = 13.25 ≈ 13.3 ✓; 128/1696 = 0.0755 yr = 27.6 d ≈ 28 d ✓; balancing load 6.04 × 10⁵ mol N yr⁻¹ = 8.45 t N yr⁻¹ ✓; 4 mg L⁻¹ → 13.8 d ≈ 14 d ✓; 636 t C / 1.6 × 10⁷ m³ = 39.8 ≈ 40 g C m⁻³ yr⁻¹ ✓; 159 g dry matter per mol N → 1272 t ≈ 1.3 × 10³ t yr⁻¹ ✓.
- Practice 1: 9.7 × 10⁹ → 0.136 TgN yr⁻¹ ✓; 11.1 × 10⁹ → 0.155 TgN yr⁻¹ ✓; 9.7/7.9 = 1.23 ("23 % larger") ✓; 125 TgN → 8.93 × 10¹² mol → 525× ✓.
- Practice 4: 3.3 × 10⁹ mol N → 1.65 × 10⁹ mol N₂ and 3.3 × 10⁹ mol NH₃ ✓; n(H₂) = 3 × 1.65 × 10⁹ = 4.95 × 10⁹ ✓; 1.2375 × 10⁹ mol CH₄ and 2.475 × 10⁹ mol H₂O ✓; 1.98 × 10¹⁰ g = 1.98 × 10⁷ kg = 1.98 × 10⁴ t ✓; 1.65 × 10⁹/0.78 = 2.115 × 10⁹ mol air × 24.0 L mol⁻¹ = 5.08 × 10¹⁰ L = 5.08 × 10⁷ m³ ✓ (24.0 L mol⁻¹ is right for 20 °C, 1 atm); 34 %/66 % ✓.
- Practice 3: 592 − 571 = 21 ≠ 56 ✓; 227 + 108 = 335 TgCH₄ yr⁻¹ anthropogenic ✓; 1 − e⁻¹ = 0.63 ✓.
- Chemistry/notation: N₂ + 3H₂ → 2NH₃ ✓; CH₄ + 2H₂O → CO₂ + 4H₂ ✓; denitrification NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ with falling N oxidation state (+5, +3, +2, +1, 0) ✓; O₂ + C_org → CO₂ + H₂O balanced ✓; Fe catalyst / high P,T for Haber–Bosch ✓; N₂ 78 % by volume ✓; 2.5 Gyr age of the cycle pathways ✓; 800 % fertiliser rise 1960–2000 and ~50 % from wheat/rice/maize ✓ (both in notes); 23 % CH₄ share of CO₂+CH₄+N₂O warming ✓; 9 ± 2 yr lifetime ✓; 10 billion by 2050 ✓; 125/85/45/35/57/69 TgN ✓ (notes, and the notes state the six totals are not mapped onto individual arrows, as the files claim).
- CH₄ SVG mapping: flat series drawn at y ≈ 210 → ≈700 on the 600–1800 axis ✓; orange endpoint y = 28 → ≈1857, matching the caption's "≈1850–1900 by 2020" ✓.
- Consistency: formula cards, examples and practice use the same symbols (C, E, S, τ, C_ss, C₀, n_N, m_N, M_N), the same fluxes (7.9/11.1/9.7/3.3/1.8/4.9/17.0) and the same budget numbers (592/571/227/194/108/39/28/531/40/+56) as the theory; no contradictory numbers found between files.

## Not verifiable

- Whether Haber-Bosch (3.3) is a *subset* of the human-facilitated arrow (9.7): the notes list both as separate labelled arrows and the notes' gap section says the block geometry mapping is a reading, not a printed fact. The topic consistently assumes the subset relation (34 %, 66 %), which is physically sensible (46 of 136 Tg N yr⁻¹), but it cannot be confirmed from the notes.
- Which arrow the slide actually renders smallest (see error 5) and whether the original Canfield arrow widths are strictly proportional — the notes give only a qualitative visual description.
- The unit of the CH₄ axis (illegible in the render per notes), so "600–700" and "1850–1900" are unit-less numbers on the slide; the files say so correctly.
- τ_CO₂ ≈ 1000 yr used in example 2 is not on the slide (slide/notes say "hundreds of years"); it is a standard perturbation lifetime, but it cannot be checked against the source, and the theory's "hundreds of years" and the example's 1000 yr are not the same statement.
- The 159 g dry-matter-per-mol-N constant in example 3 and the ~5000 TgCH₄ global burden are standard literature values, not on the slide (both are within the accepted ranges).
- Whether the survey's "~1850–1900 by 2020" and the flat "600–700" readings of the slide's curves (and hence the SVG redraw's curve shapes) match the original pixels — only the notes' readings are available.
