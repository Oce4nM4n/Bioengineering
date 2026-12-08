/* BIO3 — peptide m/z calculator for mass spectrometry.
 *
 * Given an amino-acid sequence (single-letter input, e.g. "EKQ"), look up each
 * residue's average mass from the residue table below and sum them -> M_res.
 * Pick the spray-solution pH: Low (acidic) gives z = 1 + #Lys + #Arg + #His
 * (N-terminus plus protonated basic side chains), High (basic) gives
 * z = 1 + #Asp + #Glu (C-terminus plus deprotonated acidic side chains).
 * Then M = M_res + M_H2O and m/z = (M + z·m_p) / z, fully rearrangeable:
 * any of M_res, M, z, mz can be solved for from the others.
 *
 * The sequence and pH controls are UI-only (they are strings/enums, not
 * solver variables): they compute M_res and z and feed them into the
 * equation network, which stays fully rearrangeable.
 *
 * Assumes a global BIO.calculators (set up by src/_shared/js/calculator.js).
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  /* Average residue masses (Da), free amino acid minus water. */
  var RESIDUE_MASS = {
    A: 71.08, R: 156.19, N: 114.10, D: 115.09, C: 103.14,
    E: 129.12, Q: 128.13, G: 57.05, H: 137.14, I: 113.16,
    L: 113.16, K: 128.17, M: 131.19, F: 147.18, P: 97.12,
    S: 87.08, T: 101.11, W: 186.21, Y: 163.18, V: 99.13
  };

  function residueMassSumAndCharge(seq, pH) {
    var s = String(seq || '').toUpperCase();
    var total = 0, count = 0, k = 0, r = 0, h = 0, d = 0, e = 0;
    for (var i = 0; i < s.length; i++) {
      var aa = s.charAt(i);
      if (aa === ' ' || aa === '\t' || aa === '\n' || aa === '\r' || aa === '-' || aa === '.') continue;
      if (!(aa in RESIDUE_MASS)) return null;        /* unreadable sequence */
      total += RESIDUE_MASS[aa];
      count++;
      if (aa === 'K') k++; else if (aa === 'R') r++; else if (aa === 'H') h++;
      else if (aa === 'D') d++; else if (aa === 'E') e++;
    }
    if (count === 0) return null;                    /* nothing to compute from */
    var z = (pH === 'high') ? 1 + d + e : 1 + k + r + h;
    return { M_res: total, z: z };
  }

  BIO.calculators.register({
    id: 'peptide-mz',
    name: 'Peptide m/z (mass spectrometry)',
    topic: 'Protein mass spectrometry',
    topicIds: ['protein-production-and-turnover'],
    description:
      'Enter a peptide as a single-letter sequence (e.g. EKQ): each residue\'s average mass is looked up from the table below and summed. ' +
      'Pick the spray-solution pH — Low (acidic) gives z = 1 + #Lys + #Arg + #His, High (basic) gives z = 1 + #Asp + #Glu — ' +
      'and the calculator fills in the sum of residue masses and the charge state. ' +
      'It then applies m/z = (M + z·m_p) / z with M = Σm_res + M_H2O (18.015 Da water for the free termini). ' +
      'Works in reverse too: a measured m/z and charge state give the neutral mass, which you can match against candidate sequences.',
    variables: {
      M_res: { label: 'Sum of residue masses', unit: 'Da', symbol: 'Σm_res', desc: 'Sum of the average residue masses of every amino acid in the sequence (filled in from the sequence above, or entered directly).', positive: true },
      M: { label: 'Neutral peptide mass', unit: 'Da', symbol: 'M', desc: 'Mass of the intact neutral peptide, M = Σm_res + M_H2O.', positive: true },
      z: { label: 'Charge state', unit: '', symbol: 'z', desc: 'Number of protons attached in the ESI source (filled in from the sequence and pH above, or entered directly).', positive: true, integer: true, min: 1 },
      mz: { label: 'Mass-to-charge ratio', unit: '', symbol: 'm/z', desc: 'What the mass spectrometer records.', positive: true, min: 1.007 }
    },
    constants: { M_H2O: 18.015, m_p: 1.007 },
    equations: [
      { expr: 'M = M_res + M_H2O', label: 'Neutral peptide mass', note: 'M = Σm_res + M_H2O' },
      { expr: 'mz = (M + z*m_p)/z', label: 'Mass-to-charge ratio', note: 'm/z = (M + z·m_p)/z' },
      { expr: 'M_res = mz*z - z*m_p - M_H2O', label: 'Residue mass sum from a peak', note: 'Σm_res = (m/z)·z − z·m_p − M_H2O' }
    ],
    defaultTarget: 'mz',
    controls: [
      {
        id: 'sequence',
        label: 'Amino-acid sequence',
        symbol: 'seq',
        inputMode: 'text',
        desc: 'Single-letter sequence (e.g. EKQ). Each residue\'s average mass is looked up in the table below and summed; the total lands in "Sum of residue masses".'
      },
      {
        id: 'pH',
        label: 'Spray-solution pH',
        symbol: 'pH',
        type: 'select',
        value: 'low',
        options: [
          { value: 'low', label: 'Low (acidic)' },
          { value: 'high', label: 'High (basic)' }
        ],
        desc: 'Low: z = 1 + #Lys + #Arg + #His. High: z = 1 + #Asp + #Glu. The result lands in "Charge state".'
      }
    ],
    computeControls: function (values) {
      return residueMassSumAndCharge(values.sequence, values.pH);
    },
    examples: [
      {
        title: 'EKQ at acidic pH — m/z of the 2+ ion',
        inputs: { M_res: 385.42, z: 2 },
        target: 'mz',
        note: 'E 129.12 + K 128.17 + Q 128.13 = 385.42 Da of residues; + 18.015 water = 403.435 Da neutral. m/z = (403.435 + 2 × 1.007) / 2 ≈ 202.7 — matches the observed 202.7.'
      },
      {
        title: 'Neutral mass from an observed peak',
        inputs: { mz: 202.7, z: 2 },
        target: 'M',
        note: 'Σm_res = 2 × 202.7 − 2 × 1.007 − 18.015 ≈ 385 Da of residues; M ≈ 403 Da — compatible with EKQ (403.435 Da neutral).'
      },
      {
        title: 'EQQ at basic pH — m/z of the 2+ ion',
        inputs: { M_res: 385.38, z: 2 },
        target: 'mz',
        note: 'E 129.12 + Q 128.13 + Q 128.13 = 385.38 Da of residues; at high pH only the Glu side chain and the C-terminus carry charge, so z = 2. m/z = (403.395 + 2 × 1.007) / 2 ≈ 202.7.'
      },
      {
        title: 'GGK is far too light',
        inputs: { M_res: 57 + 57 + 128, z: 1 },
        target: 'mz',
        note: 'G ≈ 57 + G ≈ 57 + K ≈ 128 = 242 Da of residues; + water = 260 Da neutral; m/z ≈ (260 + 1.007) / 1 ≈ 261 — nowhere near 202.7.'
      }
    ],
    notes:
      '<p><strong>How to use.</strong> Type the peptide as a single-letter sequence (e.g. EKQ) and pick the spray-solution pH. The residue masses are summed and the charge state is worked out from the pH rules below, and both are filled into their fields. Then read off m/z — or solve the other way: enter an observed m/z and charge state to get the neutral mass, and match it against candidate sequences. You can always override "Sum of residue masses" and "Charge state" by typing them directly.</p>' +
      '<p><strong>Worked example — the pasted question.</strong> At acidic pH a tripeptide gives m/z ≈ 202.7. Candidate EKQ: E ≈ 129 + K ≈ 128 + Q ≈ 128 = 385 Da of residues, + 18 Da water = 403 Da neutral. Assuming a doubly charged ion [M+2H]²⁺: m/z = (403 + 2 × 1.007) / 2 ≈ 202.5 — a match. With the exact residue masses, EKQ gives Σm_res = 385.42 Da, M = 403.435 Da and m/z = (403.435 + 2 × 1.007) / 2 ≈ 202.7. GGG (≈ 189 Da of residues) is far too light, and EQQ lacks basic side chains so at acidic pH it stays mainly 1+ near m/z ≈ 404 — the 202.7 peak wants z = 2, which EKQ delivers.</p>' +
      '<p><strong>Charge state from pH.</strong> The charge is set by the spray solution, not by the mass. At acidic (low) pH the N-terminus and the basic side chains (Lys, Arg, His) are protonated: <strong>z = 1 + #Lys + #Arg + #His</strong>. At basic (high) pH the N-terminus and basic side chains are neutral and the C-terminus and acidic side chains (Asp, Glu) carry the charge: <strong>z = 1 + #Asp + #Glu</strong>. A peptide with no ionisable group (e.g. EQQ at acidic pH) stays mostly 1+; one with K or R readily forms 2+ or 3+. A neutral peptide (z = 0) is invisible in ESI.</p>' +
      '<p><strong>Average residue masses (Da).</strong> Free amino acid minus water, per residue; add one water (18.015 Da) for the free N- and C-termini to get the neutral mass. The full table:</p>' +
      '<img src="../assets/images/amino-acid-masses.png" alt="Average residue masses per amino acid (Da)" style="max-width:100%;height:auto;display:block;margin:1rem 0"> ' +
      '<p class="xsmall muted">Table reference: src/_shared/assets/images/amino-acid-masses.png.</p>' +
      '<p><strong>Caveats.</strong> These are average masses; instruments record monoisotopic masses and resolve isotopologues ~1.003 Da apart. Adducts such as [M+H+Na]⁺ shift the peak. The worked charge rules assume the termini behave as above; real ESI charge distributions also depend on the spray conditions.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
