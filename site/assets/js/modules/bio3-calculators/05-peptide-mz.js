/* BIO3 — peptide m/z calculator for mass spectrometry.
 *
 * Given an amino-acid sequence (residue masses looked up from the table below),
 * compute the neutral mass M = sum(residue masses) + water, then the
 * mass-to-charge ratio m/z = (M + z·m_p) / z for any charge state z.
 * Works in reverse too: a measured m/z and charge state give the neutral
 * mass, which you can match against candidate sequences.
 *
 * Assumes a global BIO.calculators (set up by src/_shared/js/calculator.js).
 */

(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'peptide-mz',
    name: 'Peptide m/z (mass spectrometry)',
    topic: 'Protein mass spectrometry',
    topicIds: ['protein-production-and-turnover'],
    description:
      'Compute the mass-to-charge ratio a mass spectrometer records for a peptide ion. ' +
      'Look up each residue\'s average mass from the table below, add water (18.015 Da) for the neutral mass, ' +
      'then apply m/z = (M + z·m_p) / z. Works in reverse: a measured peak and charge state give the neutral mass, ' +
      'which you can match against candidate sequences.',
    variables: {
      M_res: { label: 'Sum of residue masses', unit: 'Da', symbol: 'Σm_res', desc: 'Add the average residue mass of every amino acid in the sequence (see table below).', positive: true },
      M: { label: 'Neutral peptide mass', unit: 'Da', symbol: 'M', desc: 'Mass of the intact neutral peptide, M = Σm_res + M_H2O.', positive: true },
      z: { label: 'Charge state', unit: '', symbol: 'z', desc: 'Number of protons attached in the ESI source (1+, 2+, 3+ …).', positive: true, integer: true, min: 1 },
      mz: { label: 'Mass-to-charge ratio', unit: '', symbol: 'm/z', desc: 'What the mass spectrometer records.', positive: true, min: 1.007 }
    },
    constants: { M_H2O: 18.015, m_p: 1.007 },
    equations: [
      { expr: 'M = M_res + M_H2O', label: 'Neutral peptide mass', note: 'M = Σm_res + M_H2O' },
      { expr: 'mz = (M + z*m_p)/z', label: 'Mass-to-charge ratio', note: 'm/z = (M + z·m_p)/z' },
      { expr: 'M_res = mz*z - z*m_p - M_H2O', label: 'Residue mass sum from a peak', note: 'Σm_res = (m/z)·z − z·m_p − M_H2O' }
    ],
    defaultTarget: 'mz',
    examples: [
      {
        title: 'EKQ at acidic pH — m/z of the 2+ ion',
        inputs: { M_res: 385.0, z: 2 },
        target: 'mz',
        note: 'E ≈ 129 + K ≈ 128 + Q ≈ 128 = 385 Da of residues; + 18.015 water = 403 Da neutral. m/z = (403 + 2×1.007)/2 ≈ 202.5 — matches the observed 202.7.'
      },
      {
        title: 'Neutral mass from an observed peak',
        inputs: { mz: 202.7, z: 2 },
        target: 'M',
        note: 'Σm_res = 2×202.7 − 2×1.007 − 18.015 ≈ 385 Da of residues; M = 385 + 18.015 ≈ 403 Da — compatible with EKQ.'
      },
      {
        title: 'GGK is far too light',
        inputs: { M_res: 57+57+128, z: 1 },
        target: 'mz',
        note: 'G ≈ 57 + G ≈ 57 + K ≈ 128 = 242 Da of residues; + water = 260 Da neutral; m/z ≈ (260 + 1.007)/1 ≈ 261 — nowhere near 202.7.'
      }
    ],
    notes:
      '<p><strong>How to use.</strong> Look up each residue in the table below, add them up, and enter the total as "Sum of residue masses". Add one water (18.015 Da) for the free termini to get the neutral mass. Then pick a charge state and read off m/z. Or go backwards: enter an observed m/z and charge state to get the neutral mass, then see which candidate sequence matches.</p>' +
      '<p><strong>Worked example — the pasted question.</strong> At acidic pH a tripeptide gives m/z ≈ 202.7. Assuming a doubly charged ion [M+2H]²⁺: M ≈ 2 × 202.7 − 2 × 1.007 ≈ 403 Da. Candidate EKQ: E ≈ 129 + K ≈ 128 + Q ≈ 128 = 385 Da of residues, + 18 Da water = 403 Da neutral. m/z = (403 + 2 × 1.007) / 2 ≈ 202.5 — a match. GGG (≈ 189 Da) is far too light. EQQ lacks basic side chains so it stays mainly 1+ near m/z ≈ 404. EKK with two lysines is driven to higher charge states (~3+, m/z ≈ 135). EKQ fits.</p>' +
      '<p><strong>Average residue masses (Da).</strong> These are the residue masses (free amino acid minus water) used to build up a peptide; add one water (18.015 Da) for the free N- and C-termini.</p>' +
      '<table><thead><tr><th>AA</th><th>Residue</th><th>AA</th><th>Residue</th><th>AA</th><th>Residue</th><th>AA</th><th>Residue</th></tr></thead><tbody>' +
      '<tr><td>A</td><td>71.08</td><td>R</td><td>156.19</td><td>N</td><td>114.10</td><td>D</td><td>115.09</td></tr>' +
      '<tr><td>C</td><td>103.14</td><td>E</td><td>129.12</td><td>Q</td><td>128.13</td><td>G</td><td>57.05</td></tr>' +
      '<tr><td>H</td><td>137.14</td><td>I</td><td>113.16</td><td>L</td><td>113.16</td><td>K</td><td>128.17</td></tr>' +
      '<tr><td>M</td><td>131.19</td><td>F</td><td>147.18</td><td>P</td><td>97.12</td><td>S</td><td>87.08</td></tr>' +
      '<tr><td>T</td><td>101.11</td><td>W</td><td>186.21</td><td>Y</td><td>163.18</td><td>V</td><td>99.13</td></tr>' +
      '</tbody></table>' +
      '<p><strong>Amino-acid charge by pH (side-chain contribution to <em>z</em>).</strong> Use this to pick the charge state for the m/z calculation. At acidic pH basic side chains are protonated (+1) and acidic ones are neutral (0); at neutral pH the reverse; at high pH even K and Y start losing their charge.</p>' +
      '<table><thead><tr><th>AA</th><th>Side chain</th><th>Acidic pH</th><th>Neutral pH</th><th>Basic pH</th><th>AA</th><th>Side chain</th><th>Acidic pH</th><th>Neutral pH</th><th>Basic pH</th></tr></thead><tbody>' +
      '<tr><td>A</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td><td>L</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>R</td><td>basic (+)</td><td>+1</td><td>+1</td><td>+1</td><td>K</td><td>basic (+)</td><td>+1</td><td>+1</td><td>~0</td></tr>' +
      '<tr><td>N</td><td>polar</td><td>0</td><td>0</td><td>0</td><td>M</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>D</td><td>acidic (−)</td><td>0</td><td>−1</td><td>−1</td><td>F</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>C</td><td>polar</td><td>0</td><td>0</td><td>−1</td><td>P</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>Q</td><td>polar</td><td>0</td><td>0</td><td>0</td><td>S</td><td>polar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>E</td><td>acidic (−)</td><td>0</td><td>−1</td><td>−1</td><td>T</td><td>polar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>G</td><td>—</td><td>0</td><td>0</td><td>0</td><td>W</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '<tr><td>H</td><td>basic (+)</td><td>+1</td><td>~0</td><td>0</td><td>Y</td><td>polar</td><td>0</td><td>0</td><td>~−1</td></tr>' +
      '<tr><td>I</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td><td>V</td><td>nonpolar</td><td>0</td><td>0</td><td>0</td></tr>' +
      '</tbody></table>' +
      '<p><strong>Termini.</strong> Add the free termini on top: N-terminus is <strong>+1</strong> at acidic and neutral pH, <strong>0</strong> at basic pH; C-terminus is <strong>0</strong> at acidic pH, <strong>−1</strong> at neutral and basic pH. Example EKQ at acidic pH: N(+1) + E(0) + K(+1) + Q(0) + C-term(0) = +2, matching the [M+2H]²⁺ assumption in the worked example.</p>' +
      '<p><strong>Charge state.</strong> In ESI at acidic pH, basic side chains (K, R, H) and the N-terminus are protonated. A peptide with no basic group (e.g. EQQ) stays mostly 1+; one with K or R readily forms 2+ or 3+. The charge is set by the spray solution pH, not by the mass itself.</p>' +
      '<p><strong>Caveats.</strong> These are average masses; instruments record monoisotopic masses and resolve isotopologues ~1.003 Da apart. Adducts such as [M+H+Na]⁺ shift the peak. A neutral peptide (z = 0) is invisible in ESI.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
