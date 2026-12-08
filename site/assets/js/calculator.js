/* calculator.js — the shared runtime for every interactive calculator.
 *
 * A calculator is described declaratively:
 *
 *   {
 *     id, name, topic, description,
 *     variables: { sym: {label, unit, display, symbol, desc, min, max, positive, integer} },
 *     constants: { sym: value },                  // in the variable's canonical unit
 *     equations: [ {expr: 'C = eps0*epsr*A/d', label, note} ],
 *     examples: [ {title, inputs:{sym: value}, target, note} ]
 *   }
 *
 * Every number a calculator is given — inputs, constants and the `inputs` of
 * an example — is in the variable's CANONICAL unit, which is the unit the
 * equations are written in.  The user interface converts to the display unit
 * before showing it, and converts back before solving.
 *
 * The solver treats the equations as a *network*: it repeatedly looks for a
 * variable that can be isolated from the equations using the values currently
 * known, adds it, and repeats.  That is what lets the same calculator answer
 * "given these, find that" no matter which direction the question is posed,
 * and what lets a multi-stage problem (stoichiometry, antivenom dosing,
 * information content) be solved step by step with the intermediate values
 * shown to the student.
 *
 * Loads as CommonJS and as a browser global (`BIO.calculators`).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(
      require('./algebra.js'),
      require('./units.js')
    );
  } else {
    root.BIO = root.BIO || {};
    root.BIO.calculators = factory(root.BIO.Algebra, root.BIO.Units);
  }
})(typeof self !== 'undefined' ? self : this, function (Algebra, Units) {
  'use strict';

  var registry = [];

  function register(spec) {
    if (!spec || !spec.id) throw new Error('A calculator needs an id.');
    if (!spec.equations || !spec.equations.length) {
      throw new Error('Calculator "' + spec.id + '" has no equations.');
    }
    var existing = registry.filter(function (s) { return s.id === spec.id; })[0];
    if (existing) {
      throw new Error('Duplicate calculator id "' + spec.id + '".');
    }
    spec.variables = spec.variables || {};
    spec.constants = spec.constants || {};
    spec._compiled = compile(spec);
    registry.push(spec);
    return spec;
  }

  function all() { return registry; }
  function byId(id) { return registry.filter(function (s) { return s.id === id; })[0] || null; }

  /* ------------------------------------------------------------------ *
   * Compilation
   * ------------------------------------------------------------------ */

  function compile(spec) {
    var equations = spec.equations.map(function (eq, i) {
      var src = typeof eq === 'string' ? eq : eq.expr;
      var parts = Algebra.splitEquation(src);
      var residual;
      var lhs = null;
      if (parts.hasEquals) {
        lhs = parts.lhs.trim();
        residual = {
          t: 'bin', op: '-',
          l: Algebra.parse(parts.lhs),
          r: Algebra.parse(parts.rhs)
        };
      } else {
        residual = Algebra.parse(parts.rhs);
      }
      var vars = Algebra.variablesIn(residual);
      return {
        index: i,
        src: src,
        lhs: lhs,
        residual: residual,
        vars: vars,
        label: (typeof eq === 'object' && eq.label) || null,
        note: (typeof eq === 'object' && eq.note) || null
      };
    });
    var allVars = [];
    equations.forEach(function (eq) {
      eq.vars.forEach(function (v) { if (allVars.indexOf(v) < 0) allVars.push(v); });
    });
    return { equations: equations, vars: allVars };
  }

  /* ------------------------------------------------------------------ *
   * Validation
   * ------------------------------------------------------------------ */

  function validateValue(spec, name, value) {
    var meta = spec.variables[name] || {};
    if (meta.positive && value <= 0) {
      return meta.label + ' must be greater than zero.';
    }
    if (meta.nonNegative && value < 0) {
      return meta.label + ' cannot be negative.';
    }
    if (meta.min != null && value < meta.min) {
      return meta.label + ' must be at least ' + meta.min + '.';
    }
    if (meta.max != null && value > meta.max) {
      return meta.label + ' must be at most ' + meta.max + '.';
    }
    if (meta.integer && Math.abs(value - Math.round(value)) > 1e-9) {
      return meta.label + ' must be a whole number.';
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * The solver
   * ------------------------------------------------------------------ */

  /**
   * @param {object} spec
   * @param {object} inputs  variable -> canonical numeric value
   * @param {string} target  variable to compute
   * @param {object} [opts]  {noMissing: true} — do not work out which inputs
   *                          are missing when the answer cannot be found
   * @returns {{ok:boolean, value?:number, steps:Array, known:object,
   *            missing:string[], error?:string, required:string[]}}
   */
  function solve(spec, inputs, target, opts) {
    var known = Object.assign({}, spec.constants, inputs || {});
    var steps = [];
    var derived = {};
    var guard = 0;

    function attempt(varName) {
      for (var i = 0; i < spec._compiled.equations.length; i++) {
        var eq = spec._compiled.equations[i];
        if (eq.vars.indexOf(varName) < 0) continue;
        var res = Algebra.solveFor(eq.residual, varName, known);
        if (res.ok) {
          var step = {
            variable: varName,
            equation: eq.src,
            equationLabel: eq.label,
            rearranged: res.latex,
            substituted: null,
            value: res.value,
            method: res.method,
            used: res.required.filter(function (v) {
              return !Object.prototype.hasOwnProperty.call(spec.constants, v);
            })
          };
          var numericEnv = Object.assign({}, known);
          if (res.expr) {
            var sub = Algebra.substitute(res.expr, numericEnv);
            step.substituted = Algebra.toPlain(sub);
          }
          return { step: step, residual: eq.residual };
        }
      }
      return null;
    }

    // Pass 1 — try to answer the question directly from the user's own inputs.
    var direct = attempt(target);
    if (direct) {
      known[target] = direct.step.value;
      derived[target] = direct.step;
      return {
        ok: true,
        value: direct.step.value,
        steps: buildChain(target, derived),
        known: known,
        missing: [],
        required: direct.step.used
      };
    }

    // Pass 2 — derive intermediates until the target falls out.
    var progress = true;
    while (progress && guard++ < 200) {
      progress = false;
      for (var i = 0; i < spec._compiled.equations.length; i++) {
        var eq = spec._compiled.equations[i];
        for (var j = 0; j < eq.vars.length; j++) {
          var v = eq.vars[j];
          if (v === target) continue;
          if (Object.prototype.hasOwnProperty.call(known, v)) continue;
          var r = attempt(v);
          if (r) {
            known[v] = r.step.value;
            derived[v] = r.step;
            progress = true;
          }
        }
      }
      if (progress) {
        var t = attempt(target);
        if (t) {
          known[target] = t.step.value;
          derived[target] = t.step;
          return {
            ok: true,
            value: t.step.value,
            steps: buildChain(target, derived),
            known: known,
            missing: [],
            required: t.step.used
          };
        }
      }
    }

    // Could not answer — work out what is missing so the UI can say so.
    //
    // The probe inside missingFor asks the solver the same question again,
    // once per candidate input.  If those probes were allowed to work out
    // what THEY are missing, each probe would start the same search again:
    // the cost of one failing solve grew with the number of variables in
    // the calculator, squared, and a whole test run over every calculator
    // in every module took tens of minutes.  The probes only need to know
    // whether the answer falls out, so they are asked without the search.
    var noMissing = !!(opts && opts.noMissing);
    var missing = noMissing ? null : missingFor(spec, inputs, target);
    return {
      ok: false,
      steps: [],
      known: known,
      missing: missing,
      error: missing && missing.length
        ? 'Not enough information yet — you still need: ' + missing.join(', ') + '.'
        : 'These equations cannot be solved for ' + target + ' with the values given.'
    };
  }

  /**
   * Which variables does the user actually have to supply for a target?
   * Computed by asking the solver which single extra input unlocks the answer.
   */
  function missingFor(spec, inputs, target) {
    var candidates = spec._compiled.vars.filter(function (v) {
      if (v === target) return false;
      if (Object.prototype.hasOwnProperty.call(spec.constants, v)) return false;
      if (Object.prototype.hasOwnProperty.call(inputs, v)) return false;
      return true;
    });

    // Try each candidate on its own; if that alone is enough, prefer the
    // smallest such set.  Greedy from here keeps it simple and fast.
    var needed = [];
    var testInputs = Object.assign({}, inputs);
    for (var c = 0; c < candidates.length; c++) {
      var probe = Object.assign({}, testInputs);
      probe[candidates[c]] = 1;
      var res = solve(spec, probe, target, { noMissing: true });
      if (res.ok) {
        needed.push(candidates[c]);
        testInputs = probe;
        break;
      }
    }
    if (needed.length) {
      // Re-check whether a second candidate is now required.
      var still = solve(spec, testInputs, target, { noMissing: true });
      if (!still.ok) {
        for (var c2 = 0; c2 < candidates.length; c2++) {
          if (needed.indexOf(candidates[c2]) >= 0) continue;
          var probe2 = Object.assign({}, testInputs);
          probe2[candidates[c2]] = 1;
          var res2 = solve(spec, probe2, target, { noMissing: true });
          if (res2.ok) {
            needed.push(candidates[c2]);
            testInputs = probe2;
            break;
          }
        }
      }
      return needed;
    }
    return candidates;
  }

  /** Order the derivations so each step only uses values available earlier. */
  function buildChain(target, derived) {
    var chain = [];
    var seen = {};
    (function walk(name) {
      if (seen[name]) return;
      var step = derived[name];
      if (!step) return;
      seen[name] = true;
      step.used.forEach(function (u) {
        if (derived[u]) walk(u);
      });
      chain.push(step);
    })(target);
    return chain;
  }

  /* ------------------------------------------------------------------ *
   * Browser UI
   * ------------------------------------------------------------------ */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /**
   * Render a value that the equations hold in the variable's *canonical* unit
   * so that it can be typed into an input box, which interprets bare numbers
   * in the variable's *display* unit.
   */
  function showValue(value, meta) {
    try {
      if (!meta || !meta.unit) return String(value);
      return Units.format(Units.base(value, meta.unit), meta.display || meta.unit);
    } catch (err) {
      return String(value);
    }
  }

  function render(container, spec) {
    container.innerHTML = '';
    container.classList.add('calc');

    var head = el('div', 'calc-head');
    var h = el('h3', 'calc-title');
    h.appendChild(el('span', 'calc-icon', 'ƒ'));
    h.appendChild(document.createTextNode(spec.name));
    head.appendChild(h);
    if (spec.topic) head.appendChild(el('span', 'calc-topic', spec.topic));
    container.appendChild(head);

    if (spec.description) container.appendChild(el('p', 'calc-desc', spec.description));

    var body = el('div', 'calc-body');

    /* --- solve-for selector --- */
    var solveRow = el('div', 'calc-solve-row');
    solveRow.appendChild(el('label', 'calc-label', 'Solve for'));
    var select = el('select', 'calc-select');
    spec._compiled.vars.forEach(function (v) {
      if (spec.constants[v] != null) return;
      var meta = spec.variables[v] || {};
      var opt = el('option', null, (meta.label || v) + (meta.unit ? '  (' + (meta.display || meta.unit) + ')' : ''));
      opt.value = v;
      select.appendChild(opt);
    });
    if (spec.defaultTarget) select.value = spec.defaultTarget;
    solveRow.appendChild(select);
    body.appendChild(solveRow);

    /* --- input fields --- */
    var inputsWrap = el('div', 'calc-inputs');
    var fields = {};
    body.appendChild(inputsWrap);

    var timer = null;

    /**
     * (Re)build the editable input fields: one per variable except the current
     * "Solve for" target, which is removed from the inputs and becomes the
     * result instead.  Called at initial render and again whenever the target
     * changes, so the field set always follows the selected target.
     */
    function renderFields(targetVar) {
      inputsWrap.innerHTML = '';
      fields = {};
      spec._compiled.vars.forEach(function (v) {
        if (v === targetVar) return;
        var meta = spec.variables[v] || {};
        var field = el('div', 'calc-field');
        var lab = el('label', 'calc-field-label');
        lab.appendChild(el('span', 'calc-sym', meta.symbol || v));
        lab.appendChild(document.createTextNode(' ' + (meta.label || v)));
        field.appendChild(lab);
        var row = el('div', 'calc-field-row');
        var input = el('input', 'calc-input');
        input.type = 'text';
        input.inputMode = 'decimal';
        input.autocomplete = 'off';
        input.setAttribute('data-var', v);
        if (spec.constants[v] != null) {
          input.value = showValue(spec.constants[v], meta);
          input.readOnly = true;
          input.classList.add('is-constant');
        }
        row.appendChild(input);
        var unit = el('span', 'calc-unit', meta.display || meta.unit || '');
        row.appendChild(unit);
        field.appendChild(row);
        if (meta.desc) field.appendChild(el('p', 'calc-field-desc', meta.desc));
        var err = el('p', 'calc-error');
        err.hidden = true;
        field.appendChild(err);
        inputsWrap.appendChild(field);
        fields[v] = { wrap: field, input: input, err: err, unit: unit, meta: meta };
        input.addEventListener('input', function () {
          clearTimeout(timer);
          timer = setTimeout(update, 180);
        });
      });
    }

    renderFields(select.value);

    /* --- custom controls --- */
    /* UI-only controls that live outside the equation network (text, enums,
     * modes) but feed it: spec.computeControls(controlValues) returns
     * variable -> canonical value assignments that are written into the
     * matching input fields before each solve.  Declaring them leaves the
     * audited equation network untouched; nothing here touches the solver. */
    if (spec.controls && spec.controls.length && spec.computeControls) {
      var controlsWrap = el('div', 'calc-controls');
      var controlInputs = {};
      spec.controls.forEach(function (ctl) {
        var field = el('div', 'calc-field');
        var lab = el('label', 'calc-field-label');
        lab.appendChild(el('span', 'calc-sym', ctl.symbol || ctl.id));
        lab.appendChild(document.createTextNode(' ' + (ctl.label || ctl.id)));
        field.appendChild(lab);
        var row = el('div', 'calc-field-row');
        var input;
        if (ctl.type === 'select') {
          input = el('select', 'calc-input');
          (ctl.options || []).forEach(function (o) {
            var opt = el('option', null, o.label);
            opt.value = o.value;
            if (ctl.value != null && ctl.value === o.value) opt.selected = true;
            input.appendChild(opt);
          });
        } else {
          input = el('input', 'calc-input');
          input.type = 'text';
          input.inputMode = ctl.inputMode || 'text';
          input.autocomplete = 'off';
          input.spellcheck = false;
          if (ctl.value != null) input.value = ctl.value;
        }
        input.setAttribute('data-ctl', ctl.id);
        row.appendChild(input);
        if (ctl.unit) row.appendChild(el('span', 'calc-unit', ctl.unit));
        field.appendChild(row);
        if (ctl.desc) field.appendChild(el('p', 'calc-field-desc', ctl.desc));
        controlsWrap.appendChild(field);
        controlInputs[ctl.id] = input;
      });
      body.appendChild(controlsWrap);

      function applyControls() {
        var values = {};
        Object.keys(controlInputs).forEach(function (id) {
          var inp = controlInputs[id];
          values[id] = inp.tagName === 'SELECT'
            ? inp.options[inp.selectedIndex].value
            : inp.value;
        });
        var assignment = spec.computeControls(values);
        if (assignment) {
          Object.keys(assignment).forEach(function (v) {
            var f = fields[v];
            if (f) f.input.value = showValue(assignment[v], f.meta);
          });
        }
        update();
      }

      Object.keys(controlInputs).forEach(function (id) {
        controlInputs[id].addEventListener('input', function () {
          clearTimeout(timer);
          timer = setTimeout(applyControls, 180);
        });
      });
    }

    /* --- action buttons --- */
    var actions = el('div', 'calc-actions');
    var btnCalc = el('button', 'btn btn-primary', 'Calculate');
    btnCalc.type = 'button';
    var btnReset = el('button', 'btn', 'Reset');
    btnReset.type = 'button';
    actions.appendChild(btnCalc);
    actions.appendChild(btnReset);
    if (spec.examples && spec.examples.length) {
      var selEx = el('select', 'calc-select calc-example-select');
      selEx.appendChild(el('option', null, 'Load an example…'));
      spec.examples.forEach(function (ex, i) {
        var o = el('option', null, ex.title);
        o.value = String(i);
        selEx.appendChild(o);
      });
      actions.appendChild(selEx);
      selEx.addEventListener('change', function () {
        if (selEx.value === '') return;
        var ex = spec.examples[parseInt(selEx.value, 10)];
        if (!ex) return;
        if (ex.target && spec._compiled.vars.indexOf(ex.target) >= 0) {
          select.value = ex.target;
          renderFields(select.value);
        }
        Object.keys(fields).forEach(function (v) {
          if (!ex.inputs || ex.inputs[v] == null) { fields[v].input.value = ''; return; }
          fields[v].input.value = showValue(ex.inputs[v], fields[v].meta);
        });
        selEx.value = '';
        update();
      });
    }
    body.appendChild(actions);

    /* --- results --- */
    var resultBox = el('div', 'calc-result');
    body.appendChild(resultBox);

    container.appendChild(body);

    if (spec.notes) {
      var notes = el('div', 'calc-notes');
      notes.innerHTML = spec.notes;
      container.appendChild(notes);
    }

    /* --- behaviour --- */
    function readInputs() {
      var values = {};
      var errors = [];
      Object.keys(fields).forEach(function (v) {
        var f = fields[v];
        f.err.hidden = true;
        f.wrap.classList.remove('has-error', 'is-required');
        if (spec.constants[v] != null) {
          values[v] = spec.constants[v];
          return;
        }
        var raw = f.input.value.trim();
        if (raw === '') return;
        try {
          var parsed = Units.parseInput(raw, f.meta.unit, f.meta.display);
          var msg = validateValue(spec, v, parsed.value);
          if (msg) {
            f.err.textContent = msg;
            f.err.hidden = false;
            f.wrap.classList.add('has-error');
            errors.push(msg);
          } else {
            values[v] = parsed.value;
          }
        } catch (err) {
          f.err.textContent = err.message;
          f.err.hidden = false;
          f.wrap.classList.add('has-error');
          errors.push(err.message);
        }
      });
      return { values: values, errors: errors };
    }

    function update() {
      var read = readInputs();
      resultBox.innerHTML = '';
      if (read.errors.length) {
        resultBox.appendChild(el('p', 'calc-msg calc-msg-warn', 'Fix the highlighted field(s) above.'));
        return;
      }
      var target = select.value;
      var res = solve(spec, read.values, target);

      spec._compiled.vars.forEach(function (v) {
        if (fields[v] && res.missing.indexOf(v) >= 0) fields[v].wrap.classList.add('is-required');
      });

      if (!res.ok) {
        var warn = el('div', 'calc-msg calc-msg-warn');
        warn.appendChild(el('strong', null, 'Not enough information yet.'));
        warn.appendChild(el('p', null, res.error));
        if (res.missing.length) {
          var ul = el('ul', 'calc-missing');
          res.missing.forEach(function (v) {
            var m = spec.variables[v] || {};
            ul.appendChild(el('li', null, (m.label || v) + (m.unit ? ' — ' + (m.display || m.unit) : '')));
          });
          warn.appendChild(el('p', 'calc-missing-title', 'Supply any of these to continue:'));
          warn.appendChild(ul);
        }
        resultBox.appendChild(warn);
        return;
      }

      var meta = spec.variables[target] || {};
      var head2 = el('div', 'calc-answer');
      head2.appendChild(el('span', 'calc-answer-label', (meta.symbol || target) + ' ='));
      var val = el('span', 'calc-answer-value');
      val.textContent = Units.formatIn(res.value, meta.unit || '', meta.display || meta.unit || '');
      head2.appendChild(val);
      resultBox.appendChild(head2);

      if (meta.unit && meta.display && meta.display !== meta.unit) {
        resultBox.appendChild(el('p', 'calc-answer-alt',
          'Canonical value: ' + Units.formatIn(res.value, meta.unit, meta.unit) + '.'));
      }

      if (res.steps.length) {
        var st = el('ol', 'calc-steps');
        res.steps.forEach(function (s) {
          var li = el('li');
          if (s.equationLabel) li.appendChild(el('span', 'calc-step-title', s.equationLabel + ':'));
          li.appendChild(el('code', 'calc-step-eq', s.equation));
          if (s.rearranged) {
            li.appendChild(el('span', 'calc-step-arrow', ' → '));
            li.appendChild(el('code', 'calc-step-eq', s.rearranged));
          }
          if (s.substituted) {
            li.appendChild(el('div', 'calc-step-num', s.substituted + ' = ' + Algebra.formatNumber(s.value)));
          } else {
            li.appendChild(el('div', 'calc-step-num', '= ' + Algebra.formatNumber(s.value)));
          }
          st.appendChild(li);
        });
        resultBox.appendChild(el('h4', 'calc-subhead', 'How this was obtained'));
        resultBox.appendChild(st);
      }

      // Anything else the solver could work out for free.
      var extras = Object.keys(res.known).filter(function (v) {
        return v !== target && spec.constants[v] == null && spec.variables[v] != null;
      });
      if (extras.length) {
        var tbl = el('table', 'calc-table');
        var thead = el('thead');
        var hrow = el('tr');
        hrow.appendChild(el('th', null, 'Quantity'));
        hrow.appendChild(el('th', null, 'Value'));
        thead.appendChild(hrow);
        tbl.appendChild(thead);
        var tb = el('tbody');
        extras.forEach(function (v) {
          var m = spec.variables[v] || {};
          var tr = el('tr');
          tr.appendChild(el('td', null, (m.symbol ? m.symbol + ' — ' : '') + (m.label || v)));
          tr.appendChild(el('td', null, Units.formatIn(res.known[v], m.unit || '', m.display || m.unit || '')));
          tb.appendChild(tr);
        });
        tbl.appendChild(tb);
        resultBox.appendChild(el('h4', 'calc-subhead', 'Values that follow from your input'));
        resultBox.appendChild(tbl);
      }
    }

    select.addEventListener('change', function () {
      renderFields(select.value);
      update();
    });
    btnCalc.addEventListener('click', update);
    btnReset.addEventListener('click', function () {
      Object.keys(fields).forEach(function (v) {
        fields[v].input.value = spec.constants[v] != null
          ? showValue(spec.constants[v], fields[v].meta)
          : '';
      });
      update();
    });

    update();
    return container;
  }

  return {
    register: register,
    all: all,
    byId: byId,
    solve: solve,
    render: render,
    validateValue: validateValue,
    compile: compile
  };
});
