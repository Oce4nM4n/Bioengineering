/* BIO2 - lac operon state explorer: the two independent regulatory arms of the lac operon. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  var AX = 10; /* mM, end of both concentration axes */
  var N = 40;  /* samples per step curve */

  function isZero(v) { return Math.abs(v) < 1e-9; }

  function levelFor(L, G) {
    if (L <= 0) return 0;               /* operator occupied -> Off */
    return isZero(G) ? 1 : 0.1;         /* CAP site occupied -> High, otherwise Low */
  }
  function stateFor(L, G) {
    if (L <= 0) return 'Off';
    return isZero(G) ? 'High' : 'Low';
  }
  function armFor(L) {
    return L <= 0 ? 'Repressor arm (operator)' : 'CAP arm (cAMP-CRP)';
  }

  var ROWS = [
    { l: 'No', g: 'No', high: 'No', state: 'Off', level: 0, arm: 'Repressor arm (operator)' },
    { l: 'No', g: 'Yes', high: 'No', state: 'Off', level: 0, arm: 'Repressor arm (operator)' },
    { l: 'Yes', g: 'No', high: 'Yes', state: 'High', level: 1, arm: 'CAP arm (cAMP-CRP)' },
    { l: 'Yes', g: 'Yes', high: 'No', state: 'Low', level: 0.1, arm: 'CAP arm (cAMP-CRP)' }
  ];

  function barNote(result) {
    if (result.state === 'Off') return 'The operator is blocked by the repressor: RNA polymerase cannot start, whatever the glucose level.';
    if (result.state === 'High') return 'The operator is free and CAP-cAMP is bound: the promoter is fully activated.';
    return 'The operator is free but the promoter is not activated, so transcription stays weak.';
  }

  function truthHTML(result, params) {
    var rows = result.truthTable.rows, cur = result.truthTable.current, html = '';
    var head = ['Lactose present?', 'Glucose present?', 'High?', 'Output', 'Level (a.u.)', 'Deciding arm'];
    html += '<h5 style="margin:0 0 6px;">Truth table: the four cases</h5>';
    html += '<table style="border-collapse:collapse;width:100%;font-size:0.95rem;">';
    html += '<thead><tr>';
    head.forEach(function (h) {
      html += '<th style="border:1px solid #cbd5e1;padding:6px 9px;text-align:left;background:#f1f5f9;">' + h + '</th>';
    });
    html += '</tr></thead><tbody>';
    rows.forEach(function (row, i) {
      var st = 'border:1px solid #cbd5e1;padding:6px 9px;';
      if (i === cur) st += 'background:#e0f2fe;font-weight:600;box-shadow:inset 4px 0 0 #0e7490;';
      html += '<tr style="' + st + '">';
      html += '<td>' + row.l + '</td><td>' + row.g + '</td><td>' + row.high +
              '</td><td>' + row.state + '</td><td>' + row.level + '</td><td>' + row.arm + '</td></tr>';
    });
    html += '</tbody></table>';
    html += '<p style="margin:8px 0 0;font-size:0.95rem;">Highlighted row = the case you have set: ' +
            'lactose ' + params.L + ' mM, glucose ' + params.G + ' mM &rarr; <strong>' + result.state +
            '</strong>, decided by the <strong>' + result.arm + '</strong>.</p>';
    return html;
  }

  BIO.sims.register({
    id: 'lac-operon-state',
    name: 'Lac operon state explorer',
    topic: 'Gene regulation',
    topicIds: ['gene-regulation'],
    description:
      'Move lactose and glucose to see whether the lac operon is Off, Low or High, and which of the two independent regulatory arms - the lac repressor on the operator or the cAMP-CRP complex on the CAP site - makes the decision.',
    model:
      '<p>The lac operon is read by two <strong>independent</strong> regulatory arms acting on different DNA sites.</p>' +
      '<p><strong>Negative control, operator.</strong> The lac repressor binds the operator and blocks RNA polymerase. Lactose is converted to allolactose, which binds the repressor and removes it from the DNA. In this model the operator is occupied <em>iff</em> \\(L = 0\\): with no lactose the operon is <strong>Off</strong>.</p>' +
      '<p><strong>Positive control, CAP site.</strong> Glucose lowers the intracellular cAMP concentration, so the cAMP-CRP (CAP) complex cannot bind. The CAP site is occupied <em>iff</em> \\(G = 0\\).</p>' +
      '<p>Combining the two arms gives \\(\\mathbf{1}_{\\mathrm{High}} = \\mathbf{1}_{L>0} \\cdot \\mathbf{1}_{G=0}\\), and the output state is \\(\\mathrm{Off}\\) when \\(L = 0\\), \\(\\mathrm{Low}\\) when \\(L > 0\\) and \\(G > 0\\), and \\(\\mathrm{High}\\) when \\(L > 0\\) and \\(G = 0\\).</p>' +
      '<p>The expression level is reported in arbitrary units: 0 for Off, 0.1 for Low, 1 for High - a stated convention for the bar height, not a measured rate.</p>' +
      '<p>The first step curve plots the level against glucose concentration for your current lactose setting (solid) with the other lactose regime as the dashed reference; the second plots the level against lactose concentration at your current glucose setting (solid) against the glucose-free reference (dashed).</p>' +
      '<p><strong>Assumptions.</strong> Each arm is a switch, not a graded response, so only the presence or absence of lactose and glucose matters; the two arms act independently, so neither can compensate for the other; allolactose formation and cAMP synthesis are not modelled separately; basal repression, mRNA stability and the lag in derepression are left out.</p>',
    params: [
      { id: 'L', label: 'Lactose in medium', symbol: 'L', min: 0, max: 10, step: 0.5, value: 2, unit: 'mM',
        description: 'Lactose (via allolactose) inactivates the lac repressor. In this model only its presence counts: L = 0 keeps the repressor on the operator, any L above zero removes it. The shipped case is 2 mM.' },
      { id: 'G', label: 'Glucose in medium', symbol: 'G', min: 0, max: 10, step: 0.5, value: 5, unit: 'mM',
        description: 'Glucose drains cAMP, so the CAP-cAMP complex cannot reach the CAP site. Only presence counts: G = 0 gives an occupied CAP site, any G above zero leaves it empty. The shipped case is 5 mM.' }
    ],
    compute: function (p) {
      var L = p.L, G = p.G;
      var level = levelFor(L, G);
      var state = stateFor(L, G);
      var opOcc = L <= 0 ? 1 : 0;
      var capOcc = isZero(G) ? 1 : 0;
      var high = (L > 0 && isZero(G)) ? 1 : 0;
      var current = (L > 0 ? 2 : 0) + (G > 0 ? 1 : 0);

      var otherL = L > 0 ? 0 : 1;
      var gCur = [], gOther = [], lCur = [], lRef = [], i, g, l;
      for (i = 0; i <= N; i++) {
        g = (AX * i) / N;
        gCur.push([g, levelFor(L, g)]);
        gOther.push([g, levelFor(otherL, g)]);
      }
      for (i = 0; i <= N; i++) {
        l = (AX * i) / N;
        lCur.push([l, levelFor(l, G)]);
        lRef.push([l, levelFor(l, 0)]);
      }

      return {
        scalars: [
          { label: 'Output state', value: state, formula: 'Off if L = 0; High if L > 0 and G = 0; else Low' },
          { label: 'Expression level (a.u.)', value: level, formula: 'level = 0 (Off), 0.1 (Low), 1 (High)' },
          { label: 'High indicator (1 = High)', value: high, formula: '1_High = 1_{L>0} * 1_{G=0}' },
          { label: 'Operator occupied (1 = bound)', value: opOcc, formula: 'operator occupied iff L = 0',
            note: 'L = ' + L + ' mM' },
          { label: 'CAP site occupied (1 = bound)', value: capOcc, formula: 'CAP site occupied iff G = 0',
            note: 'G = ' + G + ' mM' },
          { label: 'Deciding arm', value: armFor(L), formula: 'repressor arm if L = 0; CAP arm if L > 0',
            note: 'Which of the two independent arms fixes the state.' },
          { label: 'Current case', value: 'L = ' + L + ' mM, G = ' + G + ' mM',
            formula: 'the slider values, highlighted in the truth table' }
        ],
        plots: [
          {
            title: 'Expression level against glucose concentration',
            xLabel: 'Glucose G (mM)',
            yLabel: 'Expression level (a.u.)',
            series: [
              { label: L > 0 ? 'Lactose present, L = ' + L + ' mM (current)' : 'No lactose, L = 0 mM (current)',
                points: gCur, color: '#0e7490', width: 2 },
              { label: L > 0 ? 'No lactose (L = 0)' : 'Lactose present (L > 0)',
                points: gOther, color: '#94a3b8', dash: '5 4' }
            ],
            markers: [{ x: G, y: level, label: 'current state' }],
            refLines: [{ y: 1, label: 'High', color: '#0e7490' }, { y: 0.1, label: 'Low', color: '#94a3b8' }]
          },
          {
            title: 'Expression level against lactose concentration',
            xLabel: 'Lactose L (mM)',
            yLabel: 'Expression level (a.u.)',
            series: [
              { label: 'At the current glucose (G = ' + G + ' mM)', points: lCur, color: '#0e7490', width: 2 },
              { label: 'Glucose absent (G = 0)', points: lRef, color: '#d97706', dash: '5 4' }
            ],
            markers: [{ x: L, y: level, label: 'current state' }],
            refLines: [{ y: 1, label: 'High', color: '#0e7490' }, { y: 0.1, label: 'Low', color: '#94a3b8' }]
          }
        ],
        truthTable: { rows: ROWS.slice(), current: current },
        level: level,
        state: state,
        arm: armFor(L),
        operatorOccupied: opOcc,
        capOccupied: capOcc
      };
    },
    custom: function (container, params, result) {
      if (!container) return;
      var html = truthHTML(result, params);
      html += '<div style="display:flex;align-items:flex-end;gap:14px;margin:14px 0 4px;">';
      html += '<div style="width:46px;height:140px;border:1px solid #94a3b8;display:flex;align-items:flex-end;background:#f8fafc;">';
      html += '<div style="width:100%;height:' + (result.level * 100) + '%;background:#0e7490;"></div></div>';
      html += '<div><strong>Expression level = ' + result.level + ' a.u.</strong><br>';
      html += '<span style="font-size:0.95rem;">' + barNote(result) + '</span></div></div>';
      html += '<ul style="margin:6px 0 0;padding-left:20px;font-size:0.95rem;">';
      html += '<li>Negative control &mdash; lac repressor on the operator: <strong>' +
              (result.operatorOccupied ? 'occupied' : 'free') + '</strong> (occupied iff L = 0).</li>';
      html += '<li>Positive control &mdash; cAMP-CRP (CAP) on the CAP site: <strong>' +
              (result.capOccupied ? 'occupied' : 'free') + '</strong> (occupied iff G = 0).</li>';
      html += '</ul>';
      container.innerHTML = html;
    },
    observations: [
      'Set G = 0 and raise L from 0: the operon jumps from Off straight to High in a single step, because full expression needs both arms to be satisfied at once.',
      'With L = 0 the operon stays Off for every glucose concentration: a blocked operator cannot be rescued by CAP, because the two arms act independently.',
      'With L above 0, slide G up from 0: the solid curve drops from High to Low at the first step and then stays flat - in this model the glucose value matters only through being present or absent, so 1 mM and 10 mM give the same Low state.',
      'The solid curve always follows your current lactose setting and the dashed curve is the other regime: take the lactose to zero and the solid curve collapses onto the zero line, so the operon is Off at every glucose concentration.',
      'The truth table highlights one row at a time, and the deciding arm moves with it: Off is decided by the repressor arm (operator occupied), Low and High by the CAP arm (CAP site empty or occupied).',
      'Low is the basal case: the operator is free, so RNA polymerase can transcribe, but without cAMP-CRP the promoter works only weakly - hence 0.1 a.u. against 1 a.u. for High and 0 for Off.'
    ],
    conclusions: [
      'The lac operon is a two-input AND gate: high expression needs lactose to remove the repressor AND the absence of glucose to recruit cAMP-CRP. Either input alone leaves the operon off or only weakly on.',
      'Because the two arms read two different metabolites at two different DNA sites, the cell senses lactose and glucose at the same time - this is what makes diauxic growth on glucose followed by lactose possible.',
      'In this model concentrations collapse to presence or absence: L = 2 mM and L = 10 mM give the same state, so the sliders explore the switch behaviour, not a dose-response.',
      'Low is not a third regulatory state; it is the unactivated promoter. That is why the operon is always ready to jump to High the moment the glucose in the medium runs out.'
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
