/* 03-dose.js — antivenom dose and vial calculator for the BIO3 module. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'antivenom-dose',
    name: 'Antivenom dose and vial calculator',
    topic: 'Antibodies and antivenom',
    topicIds: ['antibodies-and-antivenom'],
    description:
      'How many animals one bite could kill, and how much antivenom the victim needs. It chains LD50 to lethal body mass to victim count, and venom composition to mean molar mass to moles of toxin to antibody mass to vials.',
    variables: {
      m_venom: { label: 'Venom per bite', unit: 'mg', desc: 'Venom mass in one bite.', positive: true },
      m_injected: { label: 'Venom injected', unit: 'mg', desc: 'Venom that reaches the victim.', positive: true },
      LD50: { label: 'Lethal dose per kg', unit: 'ppm', desc: 'Toxin mass per kg body mass that kills half the animals; ppm by mass equals mg/kg.', positive: true },
      m_lethal: { label: 'Lethal body mass', unit: 'kg', desc: 'Body mass for which the bite is exactly the median lethal dose.', positive: true },
      m_victim: { label: 'Mass per victim', unit: 'kg', desc: 'Body mass of one animal.', positive: true },
      N_victims: { label: 'Victims killed', unit: '', desc: 'Animals killed at 50 % probability.', min: 0, integer: true },
      w_SVMP: { label: 'SVMP share', unit: '%', desc: 'Mass % of snake venom metalloproteinase.', min: 0, max: 100 },
      w_SVSP: { label: 'SVSP share', unit: '%', desc: 'Mass % of snake venom serine protease.', min: 0, max: 100 },
      w_PLA2: { label: 'PLA2 share', unit: '%', desc: 'Mass % of phospholipase A2.', min: 0, max: 100 },
      w_disint: { label: 'Disintegrin share', unit: '%', desc: 'Mass % of disintegrins.', min: 0, max: 100 },
      w_lectin: { label: 'Lectin share', unit: '%', desc: 'Mass % of lectins.', min: 0, max: 100 },
      w_other: { label: 'Non-relevant share', unit: '%', desc: 'Mass % of venom not counted as toxin here.', min: 0, max: 100 },
      w_total: { label: 'Sum of shares', unit: '%', desc: 'Should come out at 100 %; otherwise the composition data are inconsistent.', min: 0, max: 100 },
      M_SVMP: { label: 'SVMP molar mass', unit: 'kDa', desc: 'Mean molar mass of the SVMP class.', positive: true },
      M_SVSP: { label: 'SVSP molar mass', unit: 'kDa', desc: 'Mean molar mass of the SVSP class.', positive: true },
      M_PLA2: { label: 'PLA2 molar mass', unit: 'kDa', desc: 'Mean molar mass of the PLA2 class.', positive: true },
      M_disint: { label: 'Disintegrin molar mass', unit: 'kDa', desc: 'Mean molar mass of the disintegrin class.', positive: true },
      M_lectin: { label: 'Lectin molar mass', unit: 'kDa', desc: 'Mean molar mass of the lectin class.', positive: true },
      M_bar: { label: 'Mean toxin molar mass', unit: 'g/mol', desc: 'Mass-weighted mean molar mass of the relevant toxins.', positive: true },
      n_toxin: { label: 'Moles of toxin', unit: 'mol', display: 'µmol', desc: 'Moles of toxin in one bite.', positive: true },
      m_Ab: { label: 'Antibody needed', unit: 'g', desc: 'Mass of IgG needed for the bite.', positive: true },
      m_vial: { label: 'Antibody per vial', unit: 'g', desc: 'IgG mass in one vial.', positive: true },
      N_vials: { label: 'Vials to give', unit: '', desc: 'Whole vials needed, rounded up.', min: 0, integer: true }
    },
    constants: {
      delivery: 0.5,
      r: 4,
      M_Ab: 150
    },
    equations: [
      { expr: 'm_injected = delivery*m_venom', label: 'Venom actually injected', note: 'Only part of the bite venom enters the wound.' },
      { expr: 'm_lethal = m_venom/LD50', label: 'Lethal body mass', note: 'A body of mass m_lethal receives m_lethal * LD50 of venom, so m_lethal = m_venom/LD50 (kg).' },
      { expr: 'N_victims = floor(m_lethal/m_victim)', label: 'Animals killed', note: 'floor(): you cannot kill half a mouse.' },
      { expr: 'w_total = w_SVMP + w_SVSP + w_PLA2 + w_disint + w_lectin + w_other', label: 'Sum of the class shares', note: 'Must come out at 100 %.' },
      { expr: 'M_bar = 1000*(w_SVMP*M_SVMP + w_SVSP*M_SVSP + w_PLA2*M_PLA2 + w_disint*M_disint + w_lectin*M_lectin)/(w_SVMP + w_SVSP + w_PLA2 + w_disint + w_lectin)', label: 'Mean molar mass of the toxins', note: 'Mass-weighted mean over the relevant classes only; the factor 1000 converts kDa to g/mol.' },
      { expr: 'n_toxin = m_injected/(1000*M_bar)', label: 'Moles of toxin injected', note: 'm_injected in mg over the molar mass in mg/mol; the factor 1000 converts g/mol to mg/mol.' },
      { expr: 'm_Ab = r*n_toxin*1000*M_Ab', label: 'Antibody mass needed', note: 'r antibodies per toxin molecule; the factor 1000 converts M_Ab from kDa to g/mol, so mol times g/mol is g.' },
      { expr: 'N_vials = ceil(m_Ab/m_vial)', label: 'Vials to give', note: 'ceil(): the last vial is used up even if only partly needed.' }
    ],
    defaultTarget: 'N_vials',
    examples: [
      {
        title: 'Puff adder - antivenom for one adult',
        inputs: {
          m_venom: 290, LD50: 0.389, m_victim: 80,
          w_SVMP: 38.46, w_SVSP: 19.48, w_PLA2: 4.3, w_disint: 17.8, w_lectin: 13.2, w_other: 6.76,
          M_SVMP: 50, M_SVSP: 30, M_PLA2: 14, M_disint: 9.5, M_lectin: 28,
          m_vial: 1
        },
        target: 'N_vials',
        note: '290 mg per bite, 50 % delivered, LD50 0.389 mg/kg, puff adder composition; 2.6 g of IgG is 3 vials of 1 g.'
      },
      {
        title: 'Puff adder - how many people could one bite kill?',
        inputs: { m_venom: 290, LD50: 0.389, m_victim: 80 },
        target: 'N_victims',
        note: 'Only venom and LD50 matter here: 745.5 kg of body mass, so 9 adults of 80 kg.'
      },
      {
        title: 'Puff adder against laboratory mice (25 g)',
        inputs: { m_venom: 290, LD50: 0.389, m_victim: 0.025 },
        target: 'N_victims',
        note: 'Same bite, 3200 times smaller victim: 29820 mice killed at 50 % probability.'
      },
      {
        title: 'Puff adder - half-gram vials',
        inputs: {
          m_venom: 290, LD50: 0.389, m_victim: 80,
          w_SVMP: 38.46, w_SVSP: 19.48, w_PLA2: 4.3, w_disint: 17.8, w_lectin: 13.2, w_other: 6.76,
          M_SVMP: 50, M_SVSP: 30, M_PLA2: 14, M_disint: 9.5, M_lectin: 28,
          m_vial: 0.5
        },
        target: 'N_vials',
        note: 'Same venom, product supplied in 0.5 g vials: 6 vials instead of 3.'
      }
    ],
    notes:
      '<p><strong>The lethal chain.</strong> LD50 is the toxin mass per kilogram of body mass that kills half the animals, so a body of mass \\(m_{lethal}\\) receives exactly \\(m_{lethal} \\times LD50\\) of venom. Equating that to the venom in one bite gives \\(m_{lethal} = m_{venom}/LD50\\): the puff adder bite carries the median lethal dose for 745.5 kg of body mass, which is 9 adults of 80 kg or 29820 mice of 25 g. The floor() is there because you cannot kill half a mouse, and the LD50 itself is a 50 % statement, not a promise.</p><p><strong>From venom to antibody.</strong> The mole count needs the mean molar mass of the <em>mix</em>, not of one toxin, and the mean must be weighted by mass because the shares are mass fractions. Renormalising over the relevant classes only, \\(\\bar{M} = \\sum_i w_i M_i / \\sum_i w_i = 3106.3/93.24 = 33.3\\) kDa \\(= 33315\\) g/mol. Then \\(n_{toxin} = 145\\) mg \\(/\\) 33315 g/mol \\(= 4.35 \\times 10^{-6}\\) mol, \\(m_{Ab} = r \\, n_{toxin} M_{Ab} = 4 \\times 4.35 \\times 10^{-6} \\times 150000 = 2.61\\) g, and with 1 g per vial that is \\(\\lceil 2.61 \\rceil = 3\\) vials.</p><p><strong>Units.</strong> The site has no mg/kg unit, so LD50 is given in ppm, which is the same number (1 ppm by mass = 1 mg/kg). Molar masses are entered in kDa (1 kDa = 1000 g/mol) and venom masses in mg (1 g = 1000 mg), and the equations carry those factors explicitly. w_total adds the six class shares: if it is not 100 % the composition data are inconsistent, and because M_bar is normalised over the relevant classes only, a wrong non-relevant share does not corrupt the answer.</p><p><strong>Where the model stops being true.</strong> LD50 is route- and species-dependent: intravenous mouse LD50 values are far lower than subcutaneous ones, and they are quoted for dry venom, so the lethal mass is an order-of-magnitude statement about a median animal rather than a prediction for one patient. The antibody step assumes every IgG binds a toxin molecule, that binding is instant and complete, and that all toxin classes are neutralised equally well. It ignores the volume of distribution, the slow escape of venom from the bite wound, the elimination of IgG and of venom-antibody complexes, and the fact that only part of the toxin is accessible. Real antivenom dosing follows clinical signs and the amount of venom, not a molar calculation, and the vial count is rounded up because the last vial is partly used.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
