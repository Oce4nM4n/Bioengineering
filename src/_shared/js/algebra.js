/* algebra.js — a small symbolic algebra engine used by every BIO calculator.
 *
 * Scope: single-equation algebraic isolation for the expressions that appear in
 * the 27020 course material (arithmetic, powers, a handful of functions).  This
 * is deliberately *not* a general CAS.  It does two things well:
 *
 *   1. Parses an expression into an AST.
 *   2. Isolates a chosen variable by inverting the operations along the path
 *      from the root of the expression down to that variable — this is what
 *      makes "enter the knowns, pick the unknown" calculators genuine
 *      rearrangements rather than hardcoded answers.
 *
 * When algebraic isolation is impossible (the variable occurs more than once,
 * or appears under an invertible function with an awkward domain) it falls
 * back to bracketed numerical root finding.
 *
 * Loads as a CommonJS module (node tests, the build script) and as a browser
 * global (`BIO.Algebra`).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BIO = root.BIO || {};
    root.BIO.Algebra = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * Tokenizer
   * ------------------------------------------------------------------ */

  var NUM_RE = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
  var IDENT_RE = /^[A-Za-z_][A-Za-z_0-9]*/;

  function tokenize(src) {
    var s = String(src);
    var out = [];
    var i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }
      if (c === '*' && s[i + 1] === '*') { out.push({ t: '^', v: '^' }); i += 2; continue; }
      var rest = s.slice(i);
      var m = rest.match(NUM_RE);
      if (m) { out.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      m = rest.match(IDENT_RE);
      if (m) { out.push({ t: 'ident', v: m[0] }); i += m[0].length; continue; }
      if ('+-*/^(),|'.indexOf(c) >= 0) { out.push({ t: c, v: c }); i++; continue; }
      throw new Error('Unexpected character "' + c + '" in expression: ' + src);
    }
    out.push({ t: 'eof' });
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Parser  →  AST
   *
   *   {t:'num', v}                 number literal
   *   {t:'var', name}              identifier
   *   {t:'neg', a}                 unary minus
   *   {t:'bin', op, l, r}          binary operation
   *   {t:'fn',  name, args[]}      function call
   * ------------------------------------------------------------------ */

  function parse(src) {
    var toks = tokenize(src);
    var p = 0;

    function peek() { return toks[p]; }
    function next() { return toks[p++]; }
    function expect(t) {
      var tk = next();
      if (tk.t !== t) throw new Error('Expected "' + t + '" but found "' + tk.t + '"');
      return tk;
    }

    function parseExpr() {
      var node = parseTerm();
      while (peek().t === '+' || peek().t === '-') {
        var op = next().v;
        node = { t: 'bin', op: op, l: node, r: parseTerm() };
      }
      return node;
    }

    function parseTerm() {
      var node = parseUnary();
      while (peek().t === '*' || peek().t === '/') {
        var op = next().v;
        node = { t: 'bin', op: op, l: node, r: parseUnary() };
      }
      return node;
    }

    function parseUnary() {
      if (peek().t === '-') { next(); return { t: 'neg', a: parseUnary() }; }
      if (peek().t === '+') { next(); return parseUnary(); }
      return parsePower();
    }

    function parsePower() {
      var base = parseAtom();
      if (peek().t === '^') {
        next();
        return { t: 'bin', op: '^', l: base, r: parseUnary() }; // right associative
      }
      return base;
    }

    function parseAtom() {
      var tk = peek();
      if (tk.t === 'num') { next(); return { t: 'num', v: tk.v }; }
      if (tk.t === 'ident') {
        next();
        if (peek().t === '(') {
          next();
          var args = [];
          if (peek().t !== ')') {
            args.push(parseExpr());
            while (peek().t === ',') { next(); args.push(parseExpr()); }
          }
          expect(')');
          return { t: 'fn', name: tk.v, args: args };
        }
        return { t: 'var', name: tk.v };
      }
      if (tk.t === '(') { next(); var e = parseExpr(); expect(')'); return e; }
      if (tk.t === '|') { next(); var a = parseExpr(); expect('|'); return { t: 'fn', name: 'abs', args: [a] }; }
      throw new Error('Unexpected token "' + tk.t + '"');
    }

    var ast = parseExpr();
    if (peek().t !== 'eof') throw new Error('Trailing input in expression: ' + src);
    return ast;
  }

  /* ------------------------------------------------------------------ *
   * Function table
   *
   * `invAst` builds the AST of the inverse function applied to an argument
   * AST — this is what lets us undo a sqrt() or an exp() symbolically.
   * ------------------------------------------------------------------ */

  var FUNCS = {
    sqrt:  { arity: 1, f: Math.sqrt, invAst: function (v) { return { t: 'bin', op: '^', l: v, r: { t: 'num', v: 2 } }; }, label: 'sqrt' },
    exp:   { arity: 1, f: Math.exp,  invAst: function (v) { return { t: 'fn', name: 'ln', args: [v] }; }, label: 'exp' },
    ln:    { arity: 1, f: Math.log,  invAst: function (v) { return { t: 'fn', name: 'exp', args: [v] }; }, label: 'ln' },
    log:   { arity: 1, f: Math.log,  invAst: function (v) { return { t: 'fn', name: 'exp', args: [v] }; }, label: 'log' },
    log10: { arity: 1, f: function (v) { return Math.log(v) / Math.LN10; },
             invAst: function (v) { return { t: 'bin', op: '^', l: { t: 'num', v: 10 }, r: v }; }, label: 'log10' },
    log2:  { arity: 1, f: function (v) { return Math.log(v) / Math.LN2; },
             invAst: function (v) { return { t: 'bin', op: '^', l: { t: 'num', v: 2 }, r: v }; }, label: 'log2' },
    abs:   { arity: 1, f: Math.abs, invAst: null, label: 'abs' },
    sin:   { arity: 1, f: Math.sin, invAst: null, label: 'sin' },
    cos:   { arity: 1, f: Math.cos, invAst: null, label: 'cos' },
    tan:   { arity: 1, f: Math.tan, invAst: null, label: 'tan' },
    asin:  { arity: 1, f: Math.asin, invAst: null, label: 'asin' },
    acos:  { arity: 1, f: Math.acos, invAst: null, label: 'acos' },
    atan:  { arity: 1, f: Math.atan, invAst: null, label: 'atan' },
    floor: { arity: 1, f: Math.floor, invAst: null, label: 'floor' },
    ceil:  { arity: 1, f: Math.ceil, invAst: null, label: 'ceil' },
    round: { arity: 1, f: Math.round, invAst: null, label: 'round' },
    sign:  { arity: 1, f: Math.sign, invAst: null, label: 'sign' },
    min:   { arity: 2, f: Math.min, invAst: null, label: 'min' },
    max:   { arity: 2, f: Math.max, invAst: null, label: 'max' }
  };

  var BUILTIN_CONSTANTS = {
    pi: Math.PI,
    PI: Math.PI,
    ln2: Math.LN2,
    ln10: Math.LN10
  };

  /* ------------------------------------------------------------------ *
   * Evaluation
   * ------------------------------------------------------------------ */

  function evaluate(node, env) {
    switch (node.t) {
      case 'num': return node.v;
      case 'var': {
        if (Object.prototype.hasOwnProperty.call(env, node.name)) return env[node.name];
        if (Object.prototype.hasOwnProperty.call(BUILTIN_CONSTANTS, node.name)) return BUILTIN_CONSTANTS[node.name];
        throw new Error('Unknown variable "' + node.name + '"');
      }
      case 'neg': return -evaluate(node.a, env);
      case 'bin': {
        var l = evaluate(node.l, env);
        var r = evaluate(node.r, env);
        switch (node.op) {
          case '+': return l + r;
          case '-': return l - r;
          case '*': return l * r;
          case '/': return l / r;
          case '^': return Math.pow(l, r);
        }
        throw new Error('Unknown operator "' + node.op + '"');
      }
      case 'fn': {
        var f = FUNCS[node.name];
        if (!f) throw new Error('Unknown function "' + node.name + '"');
        var args = node.args.map(function (a) { return evaluate(a, env); });
        return f.f.apply(null, args);
      }
    }
    throw new Error('Malformed expression node');
  }

  function variablesIn(node, acc) {
    acc = acc || [];
    switch (node.t) {
      case 'num': break;
      case 'var': if (acc.indexOf(node.name) < 0) acc.push(node.name); break;
      case 'neg': variablesIn(node.a, acc); break;
      case 'bin': variablesIn(node.l, acc); variablesIn(node.r, acc); break;
      case 'fn': node.args.forEach(function (a) { variablesIn(a, acc); }); break;
    }
    return acc;
  }

  function countTarget(node, target) {
    switch (node.t) {
      case 'num': return 0;
      case 'var': return node.name === target ? 1 : 0;
      case 'neg': return countTarget(node.a, target);
      case 'bin': return countTarget(node.l, target) + countTarget(node.r, target);
      case 'fn': return node.args.reduce(function (s, a) { return s + countTarget(a, target); }, 0);
    }
    return 0;
  }

  function contains(node, target) { return countTarget(node, target) > 0; }

  function clone(node) {
    switch (node.t) {
      case 'num': case 'var': return { t: node.t, v: node.v, name: node.name };
      case 'neg': return { t: 'neg', a: clone(node.a) };
      case 'bin': return { t: 'bin', op: node.op, l: clone(node.l), r: clone(node.r) };
      case 'fn': return { t: 'fn', name: node.name, args: node.args.map(clone) };
    }
    throw new Error('Cannot clone node');
  }

  /* ------------------------------------------------------------------ *
   * Algebraic isolation
   *
   * `invert(node, target, required)` returns an AST for the target, given
   * that `node` must evaluate to `required`.  `required` is itself an AST so
   * that the derivation is carried symbolically all the way down.
   * ------------------------------------------------------------------ */

  function invert(node, target, required) {
    switch (node.t) {
      case 'num':
        return null;

      case 'var':
        return node.name === target ? required : null;

      case 'neg':
        return invert(node.a, target, { t: 'neg', a: required });

      case 'fn': {
        var f = FUNCS[node.name];
        if (!f || f.arity !== 1 || !f.invAst) return null;
        return invert(node.args[0], target, f.invAst(required));
      }

      case 'bin': {
        var inL = countTarget(node.l, target);
        var inR = countTarget(node.r, target);
        if (inL === 0 && inR === 0) return null;
        if (inL > 0 && inR > 0) return null; // repeated variable → numerical fallback

        var need;
        if (inL > 0) {
          switch (node.op) {
            case '+': need = { t: 'bin', op: '-', l: required, r: node.r }; break;
            case '-': need = { t: 'bin', op: '+', l: required, r: node.r }; break;
            case '*': need = { t: 'bin', op: '/', l: required, r: node.r }; break;
            case '/': need = { t: 'bin', op: '*', l: required, r: node.r }; break;
            case '^': need = { t: 'bin', op: '^', l: required,
                               r: { t: 'bin', op: '/', l: { t: 'num', v: 1 }, r: node.r } }; break;
            default: return null;
          }
          return invert(node.l, target, need);
        }

        switch (node.op) {
          case '+': need = { t: 'bin', op: '-', l: required, r: node.l }; break;
          case '-': need = { t: 'bin', op: '-', l: node.l, r: required }; break;
          case '*': need = { t: 'bin', op: '/', l: required, r: node.l }; break;
          case '/': need = { t: 'bin', op: '/', l: node.l, r: required }; break;
          case '^': need = { t: 'bin', op: '/',
                             l: { t: 'fn', name: 'ln', args: [required] },
                             r: { t: 'fn', name: 'ln', args: [node.l] } }; break;
          default: return null;
        }
        return invert(node.r, target, need);
      }
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Numerical root finding (fallback)
   * ------------------------------------------------------------------ */

  function numericRoot(residual, target, env) {
    function f(x) {
      var e = Object.assign({}, env);
      e[target] = x;
      try { return evaluate(residual, e); } catch (err) { return NaN; }
    }

    var scales = [1e-15, 1e-12, 1e-9, 1e-6, 1e-3, 1e-2, 1e-1, 1, 1e1, 1e2, 1e3, 1e6, 1e9, 1e12, 1e15];
    var probes = [];

    scales.forEach(function (s) {
      probes.push(s);
      probes.push(-s);
    });
    probes.push(0);

    var best = null;
    for (var i = 0; i < probes.length; i++) {
      var y = f(probes[i]);
      if (isFinite(y) && Math.abs(y) < 1e-14) return { value: probes[i], residual: y, iterations: 0 };
    }

    for (var a = 0; a < probes.length; a++) {
      var fa = f(probes[a]);
      if (!isFinite(fa)) continue;
      for (var b = a + 1; b < probes.length; b++) {
        var fb = f(probes[b]);
        if (!isFinite(fb) || fa === 0 || fb === 0) continue;
        if ((fa < 0) === (fb < 0)) continue;
        var lo = probes[a], hi = probes[b], flo = fa;
        var iter = 0;
        for (; iter < 200; iter++) {
          var mid = (lo + hi) / 2;
          var fm = f(mid);
          if (!isFinite(fm)) { lo = (lo + mid) / 2; hi = mid; continue; }
          if (Math.abs(fm) < 1e-13 * Math.max(1, Math.abs(lo), Math.abs(hi))) { lo = hi = mid; break; }
          if ((flo < 0) === (fm < 0)) { lo = mid; flo = fm; } else { hi = mid; }
        }
        var x = (lo + hi) / 2;
        var r = Math.abs(f(x));
        if (!best || r < best.residual) best = { value: x, residual: r, iterations: iter };
      }
    }
    return best;
  }

  /* ------------------------------------------------------------------ *
   * Splitting "lhs = rhs" into a residual
   * ------------------------------------------------------------------ */

  function splitEquation(src) {
    var s = String(src);
    var depth = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      else if (c === '=' && depth === 0 && s[i + 1] !== '=' && s[i - 1] !== '!' && s[i - 1] !== '<' && s[i - 1] !== '>') {
        return { lhs: s.slice(0, i), rhs: s.slice(i + 1), hasEquals: true };
      }
    }
    return { lhs: null, rhs: s, hasEquals: false };
  }

  /* ------------------------------------------------------------------ *
   * Public API
   * ------------------------------------------------------------------ */

  /**
   * Solve `equation` for `target`.
   *
   * @param {string|object} equation  "lhs = rhs", or "expr" meaning expr = 0
   * @param {string} target            variable to isolate
   * @param {object} knowns            known variable values
   * @returns {{ok:boolean, value?:number, expr?:object, latex?:string, plain?:string,
   *            method?:string, error?:string, required?:string[]}}
   */
  function solveFor(equation, target, knowns) {
    var env = Object.assign({}, BUILTIN_CONSTANTS, knowns || {});
    var residual, src;

    try {
      if (typeof equation === 'object' && equation !== null) {
        if (equation.t) {
          // Already a parsed AST: it represents a residual (expression = 0).
          residual = equation;
          src = equation.src || '(equation)';
        } else if (equation.lhs !== undefined && equation.rhs !== undefined) {
          residual = { t: 'bin', op: '-', l: parse(equation.lhs), r: parse(equation.rhs) };
          src = equation.lhs + ' = ' + equation.rhs;
        } else {
          residual = parse(equation.expr);
          src = equation.expr;
        }
      } else {
        var parts = splitEquation(equation);
        if (parts.hasEquals) {
          residual = { t: 'bin', op: '-', l: parse(parts.lhs), r: parse(parts.rhs) };
          src = parts.lhs + ' = ' + parts.rhs;
        } else {
          residual = parse(parts.rhs);
          src = parts.rhs;
        }
      }
    } catch (err) {
      return { ok: false, error: 'Could not parse equation: ' + err.message };
    }

    var vars = variablesIn(residual);
    if (vars.indexOf(target) < 0) {
      return { ok: false, error: 'The variable "' + target + '" does not appear in this equation.' };
    }
    var required = vars.filter(function (v) { return v !== target; });

    // 1. Symbolic isolation.
    var expr = null;
    try {
      expr = simplify(invert(residual, target, { t: 'num', v: 0 }));
    } catch (err) {
      expr = null;
    }

    if (expr) {
      var missing = required.filter(function (v) {
        return !(Object.prototype.hasOwnProperty.call(env, v));
      });
      if (missing.length === 0) {
        try {
          var value = evaluate(expr, env);
          if (isFinite(value)) {
            return {
              ok: true,
              value: value,
              expr: expr,
              latex: toLatex(expr),
              plain: toPlain(expr),
              method: 'symbolic',
              required: required,
              source: src
            };
          }
        } catch (err) { /* fall through to numeric */ }
      }
    }

    // 2. Numerical fallback.
    var missingForNumeric = required.filter(function (v) {
      return !(Object.prototype.hasOwnProperty.call(env, v));
    });
    if (missingForNumeric.length === 0) {
      var root = numericRoot(residual, target, env);
      if (root && isFinite(root.value)) {
        return {
          ok: true,
          value: root.value,
          expr: null,
          latex: target + ' = ' + formatNumber(root.value),
          plain: target + ' = ' + formatNumber(root.value),
          method: 'numeric',
          required: required,
          source: src
        };
      }
    }

    var missing = missingForNumeric.length ? missingForNumeric : required.filter(function (v) {
      return !(Object.prototype.hasOwnProperty.call(env, v));
    });
    return {
      ok: false,
      error: missing.length
        ? 'Not enough information: still need ' + missing.join(', ') + '.'
        : 'Could not solve for "' + target + '" from this equation.',
      required: required,
      source: src
    };
  }

  /* ------------------------------------------------------------------ *
   * Simplification
   *
   * The inversion routine starts from "value = 0" and walks outwards, which
   * leaves a leading zero in expressions like 0 + x²/(2D).  This strips the
   * cosmetic noise so the displayed rearrangement reads like the textbook.
   * ------------------------------------------------------------------ */

  function isZero(node) { return node && node.t === 'num' && node.v === 0; }
  function isOne(node) { return node && node.t === 'num' && node.v === 1; }

  function simplify(node) {
    if (!node) return node;
    switch (node.t) {
      case 'num': case 'var': return node;
      case 'neg': return { t: 'neg', a: simplify(node.a) };
      case 'fn': return { t: 'fn', name: node.name, args: node.args.map(simplify) };
      case 'bin': {
        var l = simplify(node.l);
        var r = simplify(node.r);
        if (node.op === '+') {
          if (isZero(l)) return r;
          if (isZero(r)) return l;
        } else if (node.op === '-') {
          if (isZero(r)) return l;
          if (isZero(l)) return { t: 'neg', a: r };
        } else if (node.op === '*') {
          if (isZero(l) || isZero(r)) return { t: 'num', v: 0 };
          if (isOne(l)) return r;
          if (isOne(r)) return l;
        } else if (node.op === '/') {
          if (isOne(r)) return l;
        }
        return { t: 'bin', op: node.op, l: l, r: r };
      }
    }
    return node;
  }

  /* ------------------------------------------------------------------ *
   * Formatting
   * ------------------------------------------------------------------ */

  var PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 };

  function toLatex(node, parentPrec) {
    parentPrec = parentPrec || 0;
    switch (node.t) {
      case 'num': return String(node.v);
      case 'var': return '\\mathrm{' + node.name + '}';
      case 'neg': return '-' + toLatex(node.a, 3);
      case 'bin': {
        var p = PRECEDENCE[node.op];
        var l = toLatex(node.l, p);
        var r = toLatex(node.r, node.op === '^' ? p : p + 1);
        var s;
        switch (node.op) {
          case '+': s = l + ' + ' + r; break;
          case '-': s = l + ' - ' + r; break;
          case '*': s = l + '\\cdot ' + r; break;
          case '/': s = '\\frac{' + l + '}{' + r + '}'; break;
          case '^': s = l + '^{' + r + '}'; break;
          default: throw new Error('Unknown operator ' + node.op);
        }
        return (p < parentPrec) ? '\\left(' + s + '\\right)' : s;
      }
      case 'fn': {
        var name = node.name;
        var a = node.args.map(function (x) { return toLatex(x, 0); });
        switch (name) {
          case 'sqrt': return '\\sqrt{' + a[0] + '}';
          case 'exp': return 'e^{' + a[0] + '}';
          case 'ln': case 'log': return '\\ln\\left(' + a[0] + '\\right)';
          case 'log10': return '\\log_{10}\\left(' + a[0] + '\\right)';
          case 'log2': return '\\log_{2}\\left(' + a[0] + '\\right)';
          case 'abs': return '\\left|' + a[0] + '\\right|';
          case 'min': return '\\min\\left(' + a.join(', ') + '\\right)';
          case 'max': return '\\max\\left(' + a.join(', ') + '\\right)';
          default: return '\\' + name + '\\left(' + a.join(', ') + '\\right)';
        }
      }
    }
    throw new Error('Malformed node');
  }

  function toPlain(node, parentPrec) {
    parentPrec = parentPrec || 0;
    switch (node.t) {
      case 'num': return String(node.v);
      case 'var': return node.name;
      case 'neg': return '-' + toPlain(node.a, 3);
      case 'bin': {
        var p = PRECEDENCE[node.op];
        var l = toPlain(node.l, p);
        var r = toPlain(node.r, node.op === '^' ? p : p + 1);
        var s;
        switch (node.op) {
          case '+': s = l + ' + ' + r; break;
          case '-': s = l + ' - ' + r; break;
          case '*': s = l + ' × ' + r; break;
          case '/': s = '(' + l + ' / ' + r + ')'; break;
          case '^': s = l + '^' + r; break;
          default: throw new Error('Unknown operator ' + node.op);
        }
        return (p < parentPrec) ? '(' + s + ')' : s;
      }
      case 'fn': {
        var a = node.args.map(function (x) { return toPlain(x, 0); });
        if (node.name === 'sqrt') return 'sqrt(' + a[0] + ')';
        if (node.name === 'exp') return 'exp(' + a[0] + ')';
        if (node.name === 'ln' || node.name === 'log') return 'ln(' + a[0] + ')';
        if (node.name === 'log10') return 'log10(' + a[0] + ')';
        if (node.name === 'log2') return 'log2(' + a[0] + ')';
        if (node.name === 'abs') return 'abs(' + a[0] + ')';
        return node.name + '(' + a.join(', ') + ')';
      }
    }
    throw new Error('Malformed node');
  }

  /** Replace known variables by their numeric values (for step-by-step display). */
  function substitute(node, env) {
    switch (node.t) {
      case 'num': return node;
      case 'var': {
        if (Object.prototype.hasOwnProperty.call(env, node.name)) {
          return { t: 'num', v: env[node.name] };
        }
        return node;
      }
      case 'neg': return { t: 'neg', a: substitute(node.a, env) };
      case 'bin': return { t: 'bin', op: node.op, l: substitute(node.l, env), r: substitute(node.r, env) };
      case 'fn': return { t: 'fn', name: node.name, args: node.args.map(function (a) { return substitute(a, env); }) };
    }
    return node;
  }

  function formatNumber(v) {
    if (!isFinite(v)) return String(v);
    var a = Math.abs(v);
    if (v === 0) return '0';
    if (a >= 1e6 || a < 1e-4) {
      var exp = Math.floor(Math.log10(a));
      var mant = v / Math.pow(10, exp);
      return mant.toFixed(3) + '×10^' + exp;
    }
    if (a >= 100) return v.toFixed(1);
    if (a >= 1) return v.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
    return v.toPrecision(4).replace(/0+$/, '').replace(/\.$/, '');
  }

  return {
    parse: parse,
    evaluate: evaluate,
    variablesIn: variablesIn,
    contains: contains,
    countTarget: countTarget,
    solveFor: solveFor,
    splitEquation: splitEquation,
    toLatex: toLatex,
    toPlain: toPlain,
    substitute: substitute,
    formatNumber: formatNumber,
    clone: clone,
    FUNCS: FUNCS,
    BUILTIN_CONSTANTS: BUILTIN_CONSTANTS
  };
});
