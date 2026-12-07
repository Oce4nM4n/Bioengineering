# BIO1 — exam analysis

Sources: exam list 31.8.2026; EX1 sheet (5 pp., BIO1-01…13 + 4 discussion parts); digest-1, digest-2. Count = items whose own text names or asks the concept.

## Exam-question list

No printed numbers. Q1–Q5 = the five "work with quantitatively" bullets; C1–C12 = the twelve "be familiar as well" bullets. Both are "orientation" only.

|Label|Kind|Concepts|Asks|
|----|----|--------|-----|
|Q1|calculation|diffusion|"Diffusion", quantitative, "treated in detail in the exercises"|
|Q2|calculation|osmotic pressure|"Osmotic pressure", quantitative|
|Q3|calculation|pressure-driven flow (laminar)|"Pressure-driven flow (laminar)"|
|Q4|calculation|capillarity|"Capillarity"|
|Q5|calculation|membrane potential; charge-separation energy|"Electrostatic potential and energy stored in charge separation"|
|C1|conceptual|water|"Why is water important for life? What properties make it so special?"|
|C2|conceptual|requirements for life|"What are requirements for life as we know it?"|
|C3|conceptual|characteristics of living systems; viruses|"What are the basic characteristics of living systems and why are viruses often not considered alive?"|
|C4|conceptual|life as geological force|"What are examples of how living organisms can generate large scale geological structures?"|
|C5|calculation + conceptual|ATP; stoichiometric energy conversion|"What is the role of ATP? How much of it are we producing? Be able to perform simple stoichiometric calculations of energy conversion."|
|C6|conceptual|forms of energy; energy storage in cells|"What forms of energy does life use and how is energy stored in live cells?"|
|C7|conceptual|RNA world|"What is an argument for the RNA-world hypothesis of the origin of life?"|
|C8|conceptual|physical constraints on life|"Which basic properties of living systems are constrained by physical laws."|
|C9|conceptual|turgor pressure|"What is turgor pressure?"|
|C10|conceptual|dissipative structures|"Why are dissipative structures relevant for understanding life?"|
|C11|conceptual|transport processes|"What kind of transport processes exist in living systems and why?"|
|C12|conceptual|diffusion; pattern formation|"How can diffusion lead to pattern formation?"|

Q1–Q5 match the slide p-32 learning objectives (digest-1). C1–C12 have no exercise item at all.

## Exercise sheet

Ordered as in EX1. "Compute" = calculate rather than recall.

|Item|Asks|Concepts|Compute|
|----|----|--------|-------|
|BIO1-01 (1a)|ATP mass produced per day vs body weight|ATP; energy conversion; stoichiometry|kcal→kJ→ATP mol→mass; vs ~50 g stored ATP|
|BIO1-02 (1b i)|"How many potassium ions are inside the cell?"|ion counting; molarity; N_A|150 mM in a 10 µm sphere → mol → ×N_A|
|BIO1-03 (1b ii)|Excess negative charges on inner membrane surface for −70 mV (A→C→Q→e)|electrostatics; capacitance|A (sphere), C=ε₀ε_rA/d, Q=CV, Q/e|
|BIO1-04 (1b iii)|"Roughly one negative ion in how many is this excess charge?"|charge separation|ratio of BIO1-02 to -03; no new formula|
|BIO1-05 (1b iv)|"How many ATP molecules could be made from the energy stored in this charge separation?"|energy storage; ATP|E=CV²/2 (or QV/2) → energy per ATP (30 kJ/mol) → ATP molecules|
|1b v (discussion)|Advantage of storing energy as a membrane potential rather than as ATP|energy storage|none — discussion|
|BIO1-06 (2a)|Dopamine diffusion time across a 20 nm synaptic cleft|diffusion|t ≈ x²/2D, D=10⁻⁹ m²/s|
|BIO1-07 (2a)|Same across a whole nerve cell, ~100 µm|diffusion|t ≈ x²/2D, same D|
|BIO1-08 (2b)|Stokes–Einstein D of a protein ~10× larger; time for the same two distances|Stokes–Einstein; diffusion|D=k_BT/6πηR, then t ≈ x²/2D for 20 nm and 100 µm|
|BIO1-09 (2c)|Time to diffuse 1 m brain→leg; is that how the brain really talks to the leg?|diffusion; mechanism|t ≈ x²/2D for 1 m, then explain (signalling, not diffusion)|
|BIO1-10 (2d)|Plot swim vs diffusion distance vs time (Python); read off and calculate the crossing; above which distance does swimming pay off?|transport comparison; graph read-off|x=vt vs x=√(2Dt); crossing ~25–30 µm at ~0.8–0.9 s (digest-2 read-off)|
|2 bonus (discussion)|How many glucose molecules must wait at the destination for the trip to be worth it?|energy budget; Stokes drag|F=6πηRv, P=Fv, 38 ATP/glucose at 20 k_BT per ATP|
|BIO1-11 (3a)|Osmotic pressure of a saturated NaCl solution at 25 °C|osmotic pressure|26.3 % w/w + 1.202 kg/L → c(NaCl) → ×2 ions → Π=cRT|
|3b (discussion)|How do microorganisms in saturated brine (Dead Sea) cope?|osmoregulation|none — discussion|
|BIO1-12 (4a)|Capillary radius needed to raise water 100 m; what does that tell you about xylem?|capillarity; Jurin|r₀ = 2γcosΘ/(ρgh), vs µm-wide xylem|
|4b (discussion)|Which other physical processes help move water up a very tall tree?|transport; capillarity|none — discussion|
|BIO1-13 (5)|Average flow speed in a 5 µm capillary; comment on the difference from the measured 0.5 mm/s|pressure-driven flow; Poiseuille|v = Δp d²/(32ηl), A=π(d/2)²|

## Concept frequency

|Concept|Exam|Ex|Total|Where|
|--------|----|--|-----|-----|
|Transport mechanisms (umbrella)|1|9|10|C11; BIO1-06…13 + 4b|
|Order-of-magnitude estimation|0|13|13|sheet header; all 13 arrow items|
|Diffusion|2|6|8|Q1, C12; BIO1-06…10 + 2 bonus|
|Membrane potential / charge-separation energy|1|5|6|Q5; BIO1-02…05 + 1b v|
|Energy storage in cells|2|3|5|Q5, C6; BIO1-01, 05 + 1b v|
|ATP and stoichiometric energy conversion|1|3|4|C5; BIO1-01, 05 + 2 bonus (38 ATP/glucose)|
|Osmotic pressure|1|1|2|Q2; BIO1-11|
|Pressure-driven laminar flow (Poiseuille)|1|1|2|Q3; BIO1-13|
|Capillarity (Jurin's law)|1|1|2|Q4; BIO1-12|
|Characteristics of living systems|2|0|2|C3, C8|
|Water's special properties|1|0|1|C1|
|Requirements / conditions for life|1|0|1|C2|
|Viruses and the boundary of life|1|0|1|C3|
|Life as a geological force|1|0|1|C4|
|Forms of energy life uses|1|0|1|C6|
|RNA world|1|0|1|C7|
|Physical constraints on living systems|1|0|1|C8|
|Turgor pressure|1|0|1|C9|
|Dissipative structures / non-equilibrium life|1|0|1|C10|
|Pattern formation (Turing)|1|0|1|C12|
|Graph plotting / crossing read-off|0|1|1|BIO1-10|
|Stokes–Einstein relation|0|1|1|BIO1-08|
|Ion counting (molarity, N_A)|0|1|1|BIO1-02|
|Osmoregulation / halophile survival|0|1|1|3b discussion|
|Fick's law|0|0|0|slide p-64 only|
|Reynolds number|0|0|0|slide p-67 only|
|Allometric scaling Y=Y₀M^b|0|0|0|slide p-69 only|

## Skills demanded

- **Calculate:** 13 exercise items (all BIO1-01…13), 6 exam entries (Q1–Q5, C5). Dominant skill.
- **Apply a supplied formula:** all 13 exercise items — sheet: "All the formulas you need are either given below or on the lecture slides" (C=Aε₀/d, V=Q/C, E=QV/2, Π=cRT, t≈x²/2D, D=k_BT/6πηR, h=2γcosΘ/(ρgr₀), Re=ρuL/η, F=6πηRu, P=Fv, Q=πΔpd⁴/128ηl, v=Δp d/32ηL, Y=Y₀M^b).
- **Derive from first principles:** 0 items; BIO1-03 only chains A→C→Q→e.
- **Interpret a graph / read off:** 1 item (BIO1-10); no exam entry mentions a graph, though slides carry capillary-rise and energy-density charts.
- **Explain a mechanism:** 12 exam entries (C1–C12), 5 exercise items (BIO1-09 + four discussion parts).
- **Compare two systems:** 7 exercise items (01, 04, 06, 07, 08, 10, 13), 1 exam entry (C11).
- **Estimate an order of magnitude:** framing for all 13 arrow items; 3 check the estimate against a real value (01 body weight; 12 xylem width; 13 measured 0.5 mm/s).

## Gaps and cautions

1. Topic map, not a model paper ("The actual exam questions are not going to be the same, word for word"); the exam is a graded 2-h multiple-choice paper (digest-1). Questions per topic are unpublished — only priority is inferable.
2. Dissipative structures (slide p-53) and diffusion-driven pattern formation / Turing (p-65) are named in the exam list, explained on slides, never practised — highest pure-recall risk.
3. Turgor pressure (C9) is named in the exam list, introduced on p-47, never quantified; a "calculate turgor" item would be unanswerable from module material.
4. 1b v, 2 bonus, 3b and 4b have no answer and no quiz, so the explanatory half of the paper gets no feedback.
5. BIO1-11 is a factor-of-two trap: Π=cRT over particles, "each NaCl unit gives two ions in solution"; the exam list names osmotic pressure without specifying, so a grader may accept either factor if the assumption is stated.
6. BIO1-02/-04 need the reading 150 mM KCl = 150 mM K⁺ but 300 mM particles; the ratio in -04 is meaningful only under that reading.
7. BIO1-12 is a negative result (r₀ ≈ 0.1 µm, far below xylem width); its follow-up needs transpiration/cohesion-tension, which the exam list never mentions (C11 and C8 do not cover them).
8. BIO1-13 asks only to "comment on the difference" from 0.5 mm/s; the model omits erythrocytes in the lumen and the true driving pressure, so several very different comments would be acceptable — ambiguous marking.
9. BIO1-10's threshold (~25–30 µm, ~0.8–0.9 s) is read off a rendered graph, not printed; precision beyond ~1 significant figure is not defensible.
10. Quiz IDs are "BIO1-01…13" in the sheet but "BI01" (letter I) in the digests; the sheet has 5 pages, not 6.
11. Fick's law, Reynolds number and allometric scaling Y=Y₀M^b appear only on slides (p-64, p-67, p-69); the "Membrane Potentials, Coefficients" table (p-37) is illegible, so any Nernst-style numeric item cannot be rebuilt from the slides.
