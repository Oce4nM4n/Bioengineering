## ex1 p-1 — BIO1 – The physical principles of life

Page header (printed): **BIO1 – The physical principles of life**
Subtitle line: **27020 Bioengineering - Exercises - Autumn 2026**

Section **How to work with these exercises** (bullets):
- These are order-of-magnitude estimates. One or two significant figures is all that is expected.
- Every part marked with an arrow has a matching question in the DTU Learn quiz. Work out the number here, then enter it there.
- Parts without an arrow are discussion questions. There is no single number to find — discuss them in your group.
- All the formulas you need are either given below or on the lecture slides.

Section **Constants** (bullets, values verbatim):
- Avogadro's number $N_A = 6.02 \cdot 10^{23}\ \mathrm{mol}^{-1}$; gas constant $R = N_A k_B = 8.314\ \mathrm{J\,mol^{-1}\,K^{-1}}$
- Elementary charge $e = 1.60 \cdot 10^{-19}\ \mathrm{C}$; vacuum permittivity $\varepsilon_0 = 8.85 \cdot 10^{-12}\ \mathrm{F/m}$
- Boltzmann constant $k_B = 1.38 \cdot 10^{-23}\ \mathrm{J/K}$; $k_B T = 4.1 \cdot 10^{-21}\ \mathrm{J}$ at room temperature
- Water: viscosity $\eta = 1.0 \cdot 10^{-3}\ \mathrm{Pa \cdot s}$; surface tension $\gamma = 0.073\ \mathrm{N/m}$; density $\rho = 1000\ \mathrm{kg/m^3}$; $g = 9.81\ \mathrm{m/s^2}$

Section **Question 1 — The energy budget of a cell**

**1a) How much ATP do you make in a day?**
"Your body runs on ATP. Here you estimate how much of it you have to make every day."

**Given:**
- You take up 2000 kcal of energy per day (1 kcal = 4.184 kJ).
- About half of that energy is used to make ATP.
- Making one mole of ATP from ADP and phosphate costs about 30 kJ.
- The molar mass of ATP is 507 g/mol.

**Task:** Calculate the mass of ATP your body produces per day. Compare it with your own body weight. Your body only contains about 50 g of ATP at any moment — how can it then produce that much per day?
→ Quiz question BI01-01

**1b) The cell membrane as a capacitor**
"A cell holds a small excess of negative charge on the inside of its membrane, and a matching positive charge on the outside. This gives a voltage across the membrane of about −70 mV."
"We model this as a plate capacitor (Figure 1): the two "plates" are the inner and outer surfaces of the membrane, and the lipid bilayer between them is the insulator."

No figures on this page; no graph axes or data values. What the text layer alone loses: the two-logic structure of the sheet (arrow-marked numerical parts vs. discussion parts), the unit-bearing constants block, and that Figure 1 follows on the next page.

## ex1 p-2 — (no title printed; figure + Question 1b continuation + start of Question 2)

Page has no printed page title; it opens directly with **Figure 1** at the top, then continues "Question 1" 1b, then starts "Question 2".

**Figure 1 (plate capacitor diagram)** — a 3D perspective schematic, drawn in magenta/purple/pink/grey/yellow:
- Two vertical parallel plates standing side by side with a gap between them: the **left plate is light grey**, the **right plate is dark purple/violet** (flat rectangular slabs seen edge-on with a slight 3D thickness).
- Between the plates sits a **bright yellow vertical slab** (the dielectric/insulator layer).
- A **light grey horizontal cylinder** passes through the left plate, sticking out to the left and a short distance to the right; a **grey/dark horizontal cylinder** passes through the right plate, sticking out to the right and a short distance left. They are drawn as separate "Liquid" and "Solid" bodies respectively.
- Labels (all in magenta/purple text with leader lines):
  - **"Distance d"** above the pair, with a bracket spanning the plate separation (the $d$ direction is horizontal, left–right).
  - **"+Q"** in pink, to the left of the left plate, pointing at that plate's outer face.
  - **"−Q"** in magenta, to the right of the right plate, pointing at that plate's outer face.
  - **"Liquid"** written on the left horizontal cylinder.
  - **"Solid"** written on the right horizontal cylinder.
  - **"Conductive fluid with permittivity ε…"** in pink at the lower left, with a leader pointing to the left (liquid) body/plate region.
  - **"Dielectric with permittivity ε…"** in purple at the lower right, with a leader pointing to the yellow slab / right plate region.
  - The permittivity symbols in the caption and in these two labels carry a small subscript that is not cleanly legible at this resolution (the sheet's Given list uses $\varepsilon_r$ for relative permittivity); no numeric value is printed on the figure.
- A "BIO1s" logo sits top right (boilerplate, ignored).
- Caption printed verbatim: *"Figure 1: Plate capacitor. Charges of equal size but opposite sign sit on two plates of area A, separated by an insulator of thickness d and permittivity ε…"*
- What the text layer alone loses: the spatial claim of the figure — that charge $+Q$ sits on one face and $-Q$ on the opposite face of a thin slab of thickness $d$, with a liquid conductor and a solid conductor each contacting one side; the fact that the insulator is drawn as a distinct yellow layer between two plates; and that the labels tie $Q$ to opposite faces rather than to the same face.

**Given:** (continuation of 1b)
- The cell is a sphere of 10 µm diameter.
- All the salt inside it is KCl at a concentration of 150 mM.
- Membrane thickness $d = 5\ \mathrm{nm}$, relative permittivity $\varepsilon_r = 5$.
- Membrane voltage $V = -70\ \mathrm{mV}$.

**Formulas** (see the slide "Energy stored in charge separation"): capacitance $C = \varepsilon_0 \varepsilon_r A / d$, charge $Q = CV$, stored energy $E = CV^2 / 2$.

**Work through the following steps:**
- i. How many potassium ions are inside the cell? → Quiz question BI01-02
- ii. How many excess negative charges have to sit on the inner surface of the membrane to give a voltage of −70 mV? (First find the area $A$, then $C$, then $Q$, then divide by the elementary charge.) → Quiz question BI01-03
- iii. Roughly one negative ion in how many is this excess charge? (Compare your answers to i and ii.) → Quiz question BI01-04
- iv. How many ATP molecules could be made from the energy stored in this charge separation? → Quiz question BI01-05
- v. Discuss: what is the advantage of storing energy as a membrane potential rather than as ATP?

**Question 2 — How far does diffusion get you?**
"Neurotransmitters are small molecules used to send signals, for example from a nerve cell to a muscle cell. Their diffusion coefficient is about $D = 10^{-9}\ \mathrm{m^2/s}$."
"Useful: the time needed to diffuse a distance $x$ is roughly $t \approx x^2 / (2D)$."

**2a) Two distances**
"How long does a dopamine molecule need to diffuse across:"
- the gap between two brain cells (the synaptic cleft, about 20 nm)?
- a whole nerve cell (about 100 µm across)?

## ex1 p-3 — (no title printed; Question 2 parts 2b–2d, with a graph)

Top of page carries the carried-over arrow: **→ Quiz question BI01-06 and BI01-07**

**2b) A bigger molecule**
"A typical protein has a diameter about 10 times larger than a dopamine molecule. Use the Stokes-Einstein relation $D = k_BT/(6\pi\eta R)$ to find its diffusion coefficient, and then the time it needs for the same two distances."
→ Quiz question BI01-08

**2c) From brain to leg**
"You decide to kick a football, and your brain releases a spike of neurotransmitters. If those molecules had to diffuse all the way from your brain to your leg (about 1 m), how long would it take? Is this how your brain actually talks to your leg? If not, how does it do it?"
→ Quiz question BI01-09

**2d) Should a bacterium swim or wait?**
"A bacterium sits in a region with little food. There is more food some distance away. It has two options: swim there, or stay put and wait for the food molecules to diffuse to it. Swimming only pays off if the bacterium arrives before diffusion has evened out the difference away."

**Given:**
- Swimming speed $v = 30\ \mathrm{\mu m/s}$, so the distance swum after time $t$ is $x = vt$.
- Food diffuses with $D = 500\ \mathrm{\mu m^2/s}$, so the typical distance a food molecule spreads in time $t$ is $x \approx \sqrt{2Dt}$.

**Task:** Using Python, plot both distances against time in the same figure. Read off where the two curves cross, and calculate that crossing point. Above which distance does swimming pay off?
→ Quiz question BI01-10

**Figure (line graph, no figure number printed):**
- Axes: horizontal axis labelled **"time (s)"** at the lower right, running from 0 to a little past 3.0; tick labels 0.5, 1.0, 1.5, 2.0, 2.5, 3.0 (origin at the axis intersection, no "0" label printed). Vertical axis labelled **"distance (µm)"** at the top left, running from 0 to slightly above 80; tick labels 20, 40, 60, 80 (origin unlabelled).
- Two series:
  - **Blue straight line**, labelled **"constant velocity"** in blue text to the right of the line at mid-height. It starts at the origin (0,0) and rises linearly, reaching roughly 90 µm at about t = 3.3 s. (Consistent with $x = 30t$.)
  - **Pink/magenta curve**, labelled **"diffusion"** in pink text to the right of the curve. It starts at the origin, is initially steeper than the blue line, then bends over and flattens (square-root shape), ending at roughly 53 µm at about t = 3.3 s.
- The two curves **cross once**, at approximately $t \approx 0.8$–0.9 s and distance $\approx 25$–30 µm; beyond that crossing the blue (swimming) line lies above the pink (diffusion) curve.
- No gridlines, no markers, no shaded regions, no threshold lines, no annotations beyond the two inline series labels.
- What the text layer alone loses: the shape difference (linear vs. square-root) and that swimming only wins beyond a single crossover near 0.8 s / ~25–30 µm; the plot is the visual form of the question "above which distance does swimming pay off?"

**Bonus (harder): How many glucose molecules must be waiting at the destination for the trip to be worth the effort?**
"Assume the bacterium is a sphere of radius $R = 1\ \mathrm{\mu m}$ and that all the energy it spends goes into overcoming drag. The drag force is $F = 6\pi\eta R V$ and the power needed is $P = Fv$. One glucose molecule yields 38 ATP, and one ATP is worth about 20 $k_BT$."

A horizontal rule closes the page.

## ex1 p-4 — Question 3 – Life in saturated brine / Question 4 – How tall can a tree be?

Section **Question 3 — Life in saturated brine**
"Some organisms live in saturated salt solutions. Water inside their cells has a strong tendency to flow out, into the surrounding brine."

**Figure 2 (photograph, aerial/satellite view):** caption printed verbatim — *"Figure 2: Algal blooms turn a salt lake in China red and purple."*
- A satellite/aerial image of a salt lake: broad curved bands of colour sweep across the frame — magenta-red and crimson on the left/lower-left, purple and deep blue in the upper/right, with green-teal streaks at the top edge and darker navy water at the top right.
- Irregular light tan/beige salt-encrusted land ridges and shorelines arc through the middle and lower right, separating the coloured water bodies.
- Several **dark near-black oval/circular pools** are strung along the central ridge (roughly five of them from centre-left to centre-right), reading as deeper brine pits.
- **Thin white dashed lines** (roads/levees/dikes) run across the right side of the image, one running diagonally down the right half and others crossing the lower-left and lower-right.
- Small pale circular features and a bright white spot near the lower-centre.
- No scale bar, no magnification, no north arrow, no axis labels, no callout arrows; the image is purely illustrative of "algal blooms".
- What the text layer alone loses: that the red/purple is a *spatial* bloom pattern (colour-banded water separated by salt ridges) rather than a uniformly coloured lake, and that the bright red and the purple are two distinct bloom/water states.

**3a) How strong is the pull?**
"Calculate the osmotic pressure of a saturated NaCl solution at 25 °C, assuming it behaves as an ideal solution."

**Given:**
- The solution is 26.3 % NaCl by weight and has a density of 1.202 kg/L.
- The molar mass of NaCl is 58.44 g/mol.
- Osmotic pressure: $\Pi = cRT$, where $c$ is the concentration of dissolved particles.
- Careful: each NaCl unit gives two ions in solution.
→ Quiz question BI01-11

**3b) How do they survive it?**
"Discuss how microorganisms living under such conditions (for example in the Dead Sea) can cope."

Section **Question 4 — How tall can a tree be?**
"The coastal redwoods of Northern California grow to well over 100 m. What limits their height is the need to get water all the way to the top. Capillary action is one of the processes involved."

**4a) How thin would the capillaries have to be?**
"Jurin's law gives the height $h$ that a liquid rises in a capillary of radius $r_0$:"

$$h = \frac{2\gamma \cos\theta}{\rho g r_0}$$

**Given:** (bullets continue onto the next page)

## ex1 p-5 — (no title printed; 4a completion, 4b, Question 5 — Blood flow in a capillary)

Page opens with the continuation of 4a's **Given** bullets:
- Assume a very hydrophilic surface, i.e. a contact angle $\theta = 0$, so $\cos\theta = 1$.
- Water: $\gamma = 0.073\ \mathrm{N/m}$, $\rho = 1000\ \mathrm{kg/m^3}$, $g = 9.81\ \mathrm{m/s^2}$.

**Task:** Calculate the capillary radius that would be needed to raise water by 100 m. The water channels in a tree (the xylem) are a few micrometres wide — what does your result tell you?
→ Quiz question BI01-12

**4b) What else is going on?**
"Discuss which other physical processes help move water up a very tall tree."

Section **Question 5 — Blood flow in a capillary**
"Here you estimate how fast blood moves through one of the thinnest blood vessels in your body."

**Given:**
- Capillary diameter is 5 µm.
- The pressure drops by about 3000 Pa per cm along the capillary.
- Use the viscosity of water, $\eta = 10^{-3}\ \mathrm{Pa \cdot s}$.
- Average flow velocity: $v = \Delta p\, d / (32 \eta L)$. You get this by dividing the average flow rate from the lecture slide by the cross-sectional area $A = \pi (d/2)^2$.

**Task:** Calculate the average flow speed in m/s. The measured value is 0.5 mm/s — comment on the difference.
→ Quiz question BI01-13

No figures, graphs, tables, photos or diagrams on this page. What the text layer alone loses: that $L$ in the Hagen–Poiseuille expression is the 1 cm length over which the 3000 Pa drop occurs, and that the task explicitly asks for a comparison against a measured 0.5 mm/s rather than a single number.
