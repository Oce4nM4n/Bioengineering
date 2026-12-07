/* check-numbers.js — re-derive every published number and compare.
 *
 * Usage: node scripts/check-numbers.js [--module=bio1] [--verbose]
 *
 * WHY THIS EXISTS
 *
 * The worked examples, formula cards and practice solutions across the six
 * module sites contain hundreds of arithmetic claims of the shape
 *
 *     (8.85 × 10⁻¹²)(5)(3.14 × 10⁻¹⁰)/(5 × 10⁻⁹) ≈ 2.78 × 10⁻¹² F
 *
 * Each one was typed by hand, and a hand-typed number is exactly the kind
 * of thing that picks up a wrong exponent or a dropped factor.  The
 * verification stage checks these one module at a time by redoing the
 * arithmetic longhand — which is thorough, but it is also the *same* person
 * looking at the same claim twice, and it does not scale past six modules.
 *
 * So this script does it mechanically.  For every claim whose right-hand
 * side is a plain number and whose left-hand side is a plain arithmetic
 * expression, it evaluates the left-hand side with its own recursive-descent
 * evaluator — deliberately a second implementation, not the site's algebra
 * engine — and compares the result with the published number.
 *
 * The tolerance is the one rounding actually allows.  A number written to
 * three significant figures may be wrong by up to half a unit in the last
 * place, so that is the band the computed value has to fall inside.  This
 * means the checker reports a genuine mistake and stays quiet about correct
 * rounding; it does not flag "2.78" against 2.7806 × 10⁻¹².
 *
 * THE TOLERANCE HAS TWO PARTS
 *
 * The published number on the right of the claim is only the last step of a
 * chain, and the chain was written one rounded number at a time:
 *
 *     x₂ = 0.96488 × 0.8 + 0.26268 × (−1.2) = 0.77190 − 0.31522 = 0.45669
 *
 * Each "=" the author published rounded the value to the digits they
 * printed, so "0.77190" already carries ±0.000005 of its own, and the
 * final "0.45669" was computed from those rounded intermediates rather
 * than from the exact expression.  Comparing the published number with
 * the value computed from the *expression* therefore compares a rounded
 * result with an unrounded one and reports a disagreement that the
 * author's own arithmetic never committed.
 *
 * So the band the computed value is held to is the sum of two
 * uncertainties:
 *
 *   1. the rounding of the published number itself — half a unit in the
 *      last place it was written; and
 *   2. the uncertainty the computed value inherited from the operands it
 *      was built from — the half-ulp of every published intermediate that
 *      feeds it, propagated through the arithmetic.
 *
 * Part 2 is propagated the way the arithmetic itself propagates it: for
 * a sum or a difference the operand uncertainties add (worst case); for a
 * product or a quotient they combine in the usual way (relative
 * uncertainties in quadrature); for a power they scale with the exponent
 * and with the logarithm of the base.
 *
 * Part 2 is applied only where it belongs.  The first link of a chain is
 * computed from the problem's givens, which the author states exactly, so
 * its operands are treated as exact; every later link is built from
 * intermediates that were themselves published and rounded, so its
 * operands carry their half-ulp.  A bare integer is a count or a
 * reference ("3", "100", "6000") and is exact; a number written with
 * significant figures is a measured quantity and is not.
 *
 * A derivation usually runs over several steps, and a step of it may reuse
 * a number an earlier step published:
 *
 *     E_Ca = 12.96 mV × 2.3026 = +29.8 mV
 *     E'_Ca = 12.96 mV × 1.6094 = +20.9 mV
 *     dE = 20.9 - 29.8 = -9.0 mV
 *
 * The "29.8" and "20.9" were rounded on their way to that step, so the
 * comparison there has to know it, even though "20.9 - 29.8" is the first
 * link of its own chain.  So the checker remembers what each step of a
 * derivation published, and a number that repeats one of those
 * publications carries its rounding.  The data of the problem is not such
 * an intermediate: a given is stated exactly, and is never given one.
 *
 * The result is a band that is wide enough to forgive the rounding the
 * author was entitled to make, and no wider: a value that is wrong by one
 * percent is still reported, because one percent is far outside the
 * half-ulp of any operand involved.
 *
 * UNITS
 *
 * A published claim is often a unit conversion ("2.78 × 10⁻¹² F = 2.78 pF")
 * or an expression whose units cancel ("0.150 mol/L × 5.24 × 10⁻¹³ L").
 * Both are worth checking, and both need the units to be *understood*
 * rather than merely deleted: deleting them from both sides of a
 * conversion leaves 2.78 × 10⁻¹² next to 2.78 and invents a discrepancy
 * that is not there.
 *
 * So the checker keeps track of which unit each side is written in and
 * compares the two sides in SI base units.
 *
 * WHAT IT DELIBERATELY DOES NOT CHECK
 *
 * Claims it cannot parse are counted and reported, never silently dropped:
 * an expression that mixes a named variable with arithmetic ("x²/(2D)") has
 * no number to re-derive, so it is skipped rather than mis-checked.  The
 * summary says how many claims were checked and how many were skipped, so
 * the coverage is honest.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');

const MODULE_IDS = ['bio1', 'bio2', 'bio3', 'bio4', 'bio5', 'bio6'];

/* ------------------------------------------------------------------ *
 * Normalisation
 * ------------------------------------------------------------------ */

const SUPERSCRIPT_DIGITS = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9'
};

/* The micro sign, written as an escape so that the source encoding of
 * this file cannot change what the unit tables below mean.  The content
 * uses the micro sign (U+00B5) and the Greek mu (U+03BC) interchangeably,
 * and LaTeX writes the Greek letter; all three are folded onto this one. */
const MICRO = 'µ';

/* Find the balanced brace group that starts at `open` — the index of its
 * opening brace — and return its contents together with the index just
 * past its closing brace. */
function balancedGroup(s, open) {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') {
      depth--;
      if (depth === 0) return { inner: s.slice(open + 1, i), end: i + 1 };
    }
  }
  return null;
}

/* Replace every "\name{...}" in a string by the contents of its group.
 *
 * The group has to be read with balanced braces, because the content a
 * command guards very often carries a group of its own:
 * "\mathrm{g\,mol^{-1}}" is a molar mass.  A flat pattern stops at the
 * first "{" and leaves the whole command in the text, where it then looks
 * like an unknown word — so the unit is not recognised, and the claim is
 * either skipped or, worse, compared in the wrong scale.
 *
 * A command with no group of its own guards the single word that follows
 * it ("\mathrm m" is "m"), so the command is dropped and the word left. */
function unwrapBraced(s, name) {
  const needle = '\\' + name;
  let out = '';
  let i = 0;
  for (;;) {
    const at = s.indexOf(needle, i);
    if (at === -1) { out += s.slice(i); return out; }
    out += s.slice(i, at);

    let j = at + needle.length;
    while (j < s.length && /[A-Za-z]/.test(s[j])) j++;

    if (s[j] === '{') {
      const group = balancedGroup(s, j);
      if (group) { out += group.inner; i = group.end; continue; }
    }

    let k = j;
    while (k < s.length && /\s/.test(s[k])) k++;
    if (k > j && /[A-Za-z]/.test(s[k])) { i = k; continue; }

    out += s.slice(at, j);
    i = j;
  }
}

/* Turn the typography the module text uses into something a parser can
 * read: superscript exponents become ^-style, the multiplication signs
 * become *, and the minus sign U+2212 becomes an ASCII hyphen. */
function normalise(text) {
  let s = String(text == null ? '' : text);

  /* Superscript runs: "10⁻¹⁶" -> "10^-16".  A run of superscript digits
   * (optionally led by a superscript sign) becomes one exponent. */
  s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+|[⁻⁺][⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (run) => {
    let out = '';
    for (const ch of run) {
      if (ch === '⁻') out += '-';
      else if (ch === '⁺') out += '+';
      else out += SUPERSCRIPT_DIGITS[ch];
    }
    return '^' + out;
  });

  /* LaTeX.  The content is written in LaTeX, and the checker has to read
   * the same numbers the reader sees.  Without this, "\times 10^{6}" is
   * read as the number 9.2 followed by an unrecognised unit, and the
   * claim is compared in the wrong scale — or, worse, is compared as if
   * the trailing text were a unit of the mantissa. */
  /* The Greek mu is folded onto the micro sign before the braced
   * commands are opened up: "\mu\mathrm{m}" would otherwise become
   * "\mum", which is neither the micro sign nor anything else. */
  s = s.replace(/\\mu(?![a-zA-Z])/g, MICRO);
  s = s.replace(/[\u00B5\u03BC]/g, MICRO);

  /* A thousands separator written as "{,}" in LaTeX: "63{,}000" is
   * sixty-three thousand.  It has to go before the braces are opened up,
   * or the group is read as part of a unit and the number is read as
   * "63". */
  s = s.replace(/\{\s*,\s*\}/g, ',');

  s = s.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
  s = s.replace(/\\times|\\cdot|\\ast/g, '*');
  s = unwrapBraced(s, 'mathrm');
  s = unwrapBraced(s, 'text');
  s = s.replace(/\^\s*\{([^{}]*)\}/g, '^$1');
  s = s.replace(/\\%/g, '%');

  /* LaTeX spacing commands.  They are not arithmetic, but they sit between
   * a number and its unit, and the unit reader only looks at the text that
   * immediately follows the number.  Left in place, "3.94 \times 10^{6}\ \
   * \text{cells/mL}" reaches the unit reader as "3.94 × 10⁶ \ cells/mL",
   * the unit is not recognised, and the claim is compared in the wrong
   * scale.  The commands used across the six modules are the thin space
   * "\,", the thick space "\;", the negative thin space "\!", the escaped
   * space "\ ", and the two word spaces "\quad" and "\qquad"; "qquad" is
   * tried before "quad" so that "\qquad" is not left half-stripped. */
  s = s.replace(/\\([,;:! ]|qquad|quad)/g, ' ');

  s = s.replace(/[{}]/g, ' ');

  s = s.replace(/[×✕]/g, '*');
  s = s.replace(/[·∙•]/g, '*');
  s = s.replace(/[−–—]/g, '-');
  s = s.replace(/π/g, 'pi');
  /* The Greek mu and the micro sign are the same symbol written two ways,
   * and the content uses both; so does LaTeX, as "\mu".  The unit tables
   * below are written with the micro sign, so the Greek mu and the LaTeX
   * command are folded onto it here rather than in every table. */
  s = s.replace(/≈|≃|≅/g, '=');
  s = s.replace(/≤|≥|≠/g, ' ');

  return s;
}

/* ------------------------------------------------------------------ *
 * Numbers
 * ------------------------------------------------------------------ */

/* Parse a numeric literal at the start of a string.
 *
 * Returns { value, sig, exp, rest } where `sig` is the number of
 * significant figures the literal was written with, `exp` its decimal
 * exponent, and `rest` the text that follows the number — which is where
 * the unit of the published value is found.
 * Significant figures follow the usual convention: leading zeros are not
 * significant, trailing zeros after a decimal point are, and trailing
 * zeros in a bare integer are not.  That matters because "40 000" means
 * one significant figure, not five, and demanding five would turn correct
 * rounding into a false alarm. */
function parseNumberLiteral(text) {
  const s = String(text).trim();

  const sci = /^([+-]?)(\d+(?:\.\d+)?)\s*\*\s*10\s*\^\s*([+-]?\d+)/.exec(s);
  if (sci) {
    const mantissa = parseFloat(sci[1] + sci[2]);
    if (!Number.isFinite(mantissa)) return null;
    return {
      value: mantissa * Math.pow(10, parseInt(sci[3], 10)),
      sig: significantDigits(sci[2]),
      exp: parseInt(sci[3], 10),
      rest: s.slice(sci[0].length)
    };
  }

  /* Thousands written with a comma or with a space: "1,500" and "52 815"
   * are one number each.  The groups have to be exactly three digits, so
   * a European decimal comma ("1,5") is left alone rather than silently
   * read as fifteen. */
  const grouped = /^([+-]?)(\d{1,3}(?:[ ,]\d{3})+(?:\.\d+)?)/.exec(s);
  const plain = grouped || /^([+-]?)(\d+(?:\.\d+)?)/.exec(s);
  if (!plain) return null;
  const mantissaRaw = grouped ? plain[2].replace(/[ ,]/g, '') : plain[2];
  const value = parseFloat(plain[1] + mantissaRaw);
  if (!Number.isFinite(value)) return null;

  /* A bare integer with trailing zeros: strip them before counting. */
  let mantissaText = mantissaRaw;
  if (mantissaText.indexOf('.') === -1) {
    const stripped = mantissaText.replace(/0+$/, '');
    mantissaText = stripped.length ? stripped : '0';
  }

  const exp = value === 0 ? 0 : Math.floor(Math.log10(Math.abs(value)));
  return { value, sig: significantDigits(mantissaText), exp, rest: s.slice(plain[0].length) };
}

function significantDigits(mantissaText) {
  const digits = String(mantissaText).replace(/[^0-9]/g, '').replace(/^0+/, '');
  if (!digits.length) return 1;
  return digits.length;
}

/* Half a unit in the last published place: the largest difference that
 * still rounds to the published number. */
function roundingBand(claimed) {
  if (!claimed.sig) return Math.abs(claimed.value) * 1e-3 + 1e-300;
  const ulp = Math.pow(10, claimed.exp - (claimed.sig - 1));
  return 0.5 * ulp;
}

/* ------------------------------------------------------------------ *
 * An independent arithmetic evaluator
 *
 * This is deliberately not src/_shared/js/algebra.js.  The point of the
 * check is that the number is re-derived by a second implementation, so
 * that a bug in the site's own evaluator cannot quietly excuse itself.
 *
 * The evaluator also carries an uncertainty next to every value it
 * produces.  A number the author wrote down is a rounded number: the true
 * value can be half a unit in the last published place away from what was
 * written.  So a value computed from published numbers carries the
 * uncertainty of those numbers, propagated through the same arithmetic that
 * produced the value:
 *
 *   - in a sum or a difference the operand uncertainties add, because the
 *     errors of the summands can line up;
 *   - in a product or a quotient they combine through the relative
 *     uncertainties, in quadrature;
 *   - in a power the uncertainty of the base scales with the exponent, and
 *     the uncertainty of the exponent comes in through the logarithm.
 *
 * The uncertainty of a number is only carried when the number was itself
 * published — that is, when it is an intermediate the author rounded on the
 * way to the answer.  A value the author took from the problem statement is
 * used exactly as it was written, because the author's own arithmetic used
 * exactly those digits: rounding them again would let a wrong answer hide
 * behind a rounding step.
 * ------------------------------------------------------------------ */

/* The uncertainty of a number the author wrote inside an expression: half a
 * unit in the last place they wrote it.  It is the same measure the
 * right-hand side of a claim uses (see `roundingBand`), worked out from the
 * digits as they were written, so that one and the same number carries one
 * and the same uncertainty wherever in a chain it appears.
 *
 * A bare integer is the exception: "three molecules", "twelve cells", "one
 * hundred per cent" are counts, and a count is not rounded, so it carries
 * no uncertainty.  The same digits written as the significand of a power
 * of ten — "5 × 10³" — are a measured value and keep their significant
 * figures. */
function literalBand(token, significand) {
  const t = String(token).replace(/[ ,]/g, '');
  const m = /^([+-]?)(\d+(?:\.\d+)?)(?:[eE]([+-]?\d+))?$/.exec(t);
  if (!m) return 0;

  const bare = m[2].indexOf('.') === -1 && !m[3];
  if (bare && !significand) return 0;

  /* Significant figures follow the convention used everywhere else in this
   * file: the trailing zeros of a bare integer are not significant, the
   * trailing zeros after a decimal point are. */
  let sig = significantDigits(m[2]);
  if (m[2].indexOf('.') === -1) {
    const stripped = m[2].replace(/0+$/, '');
    if (stripped.length) sig = stripped.length;
  }

  const value = parseFloat(m[1] + m[2]) * Math.pow(10, m[3] ? parseInt(m[3], 10) : 0);
  if (!isFinite(value) || value === 0) return 0;
  const exp = Math.floor(Math.log10(Math.abs(value)));
  return roundingBand({ value, sig, exp });
}

/* Is this literal the same quantity as one the author published earlier in
 * the same derivation?
 *
 * The literal may be the significand of a power of ten ("4.02" in
 * "4.02 x 10^3") and the earlier publication may be in another unit
 * ("1.334 x 10^4 J/mol" against "13.3 kJ/mol"), so the two are compared
 * through the powers of ten that link them.  Two numbers are the same
 * published quantity when they agree to within the rounding of both. */
function matchesPublished(value, band, published) {
  if (!published || !isFinite(value) || !isFinite(published.value)) return false;
  const pubBand = roundingBand(published);
  const v = Math.abs(value);
  const p = Math.abs(published.value);
  for (let k = -3; k <= 3; k++) {
    const scale = Math.pow(10, k);
    if (Math.abs(v * scale - p) <= band * scale + pubBand) return true;
  }
  return false;
}

function evaluateArithmeticDetailed(expr, uncertain, known) {
  let pos = 0;
  const s = expr;

  function ws() { while (pos < s.length && /\s/.test(s[pos])) pos++; }

  /* A sum or a difference: the operand uncertainties add, because the
   * errors of the summands can line up. */
  function add(a, b) {
    return { value: a.value + b.value, u: a.u + b.u };
  }

  /* A product: the relative uncertainties of the operands combine in
   * quadrature, which is the usual way. */
  function mul(a, b) {
    const value = a.value * b.value;
    return {
      value,
      u: Math.hypot(Math.abs(b.value) * a.u, Math.abs(a.value) * b.u)
    };
  }

  /* A quotient: the same combination, through the relative uncertainties. */
  function div(a, b) {
    const value = a.value / b.value;
    return {
      value,
      u: Math.hypot(a.u / Math.abs(b.value),
                    Math.abs(a.value) * b.u / (b.value * b.value))
    };
  }

  /* A power: the uncertainty of the base scales with the exponent, and the
   * uncertainty of the exponent comes in through the logarithm.
   *
   * A power of ten with an integer exponent is how scientific notation is
   * written — the significand is exactly one and the exponent is an exact
   * count — so such a term carries no uncertainty of its own. */
  function power(base, exponent) {
    const b = base.value;
    const n = exponent.value;
    const value = Math.pow(b, n);
    let u = 0;
    if (!base.isTen) u = Math.abs(n * Math.pow(b, n - 1)) * base.u;
    if (b > 0 && n !== 0 && !exponent.isInt) {
      u = Math.hypot(u, Math.abs(value * Math.log(b)) * exponent.u);
    }
    return { value, u };
  }

  function parseExpression() {
    let node = parseTerm();
    for (;;) {
      ws();
      if (s[pos] === '+') { pos++; node = add(node, parseTerm()); }
      else if (s[pos] === '-') {
        pos++;
        const right = parseTerm();
        node = add(node, { value: -right.value, u: right.u });
      }
      else return node;
    }
  }

  function parseTerm() {
    let node = parseUnary();
    for (;;) {
      ws();
      if (s[pos] === '*') { pos++; node = mul(node, parseUnary()); }
      else if (s[pos] === '/') { pos++; node = div(node, parseUnary()); }
      else if (s[pos] === '(') {
        /* Implicit multiplication: "2(3)" and "(2)(3)". */
        node = mul(node, parseUnary());
      } else if (s[pos] >= '0' && s[pos] <= '9') {
        node = mul(node, parseUnary());
      } else return node;
    }
  }

  function parseUnary() {
    ws();
    if (s[pos] === '-') {
      pos++;
      const inner = parseUnary();
      return { value: -inner.value, u: inner.u, isInt: inner.isInt };
    }
    if (s[pos] === '+') { pos++; return parseUnary(); }
    return parsePower();
  }

  function parsePower() {
    const base = parseAtom();
    ws();
    if (s[pos] === '^') {
      pos++;
      const exponent = parseUnary();
      return power(base, exponent);
    }
    return base;
  }

  function parseAtom() {
    ws();
    if (s[pos] === '(') {
      pos++;
      const value = parseExpression();
      ws();
      if (s[pos] !== ')') throw new Error('missing )');
      pos++;
      return value;
    }
    if (s.slice(pos, pos + 2) === 'pi') {
      pos += 2;
      /* pi is written out as a symbol, so it is exact here. */
      return { value: Math.PI, u: 0, isInt: false, isTen: false };
    }
    if (s[pos] === 'e' || s[pos] === 'E') {
      /* Scientific notation: 8.85e-12 */
      const m = /^e[+-]?\d+/.exec(s.slice(pos));
      if (m) {
        pos += m[0].length;
        return { value: parseFloat('1' + m[0].replace('e', 'e')), u: 0 };
      }
    }
    /* A group of three digits after a separator is a thousands
     * separator, not an implicit multiplication: "100 000" is one
     * hundred thousand, and reading it as 100 x 000 would give zero.
     * The comma form is only a thousands separator when it is followed
     * by exactly three digits, so a European decimal comma ("0,24")
     * is left as two numbers rather than silently read as 24. */
    const separated = /^\d{1,3}(?:[ ,]\d{3})+(?:\.\d+)?/.exec(s.slice(pos));
    const m = separated || /^\d+(\.\d+)?([eE][+-]?\d+)?/.exec(s.slice(pos));
    if (!m) throw new Error('not a number at ' + JSON.stringify(s.slice(pos, pos + 12)));
    pos += m[0].length;
    const text = m[0];
    const value = parseFloat(text.replace(/[ ,]/g, ''));
    /* Is this number the significand of a power of ten — "5 × 10³"?  Then
     * its digits are a measured value even when they are a bare integer. */
    const significand = /^\s*\*\s*10\s*\^/.test(s.slice(pos));
    /* An integer literal is an exact count, and the base of a power of ten
     * is the significand one of scientific notation. */
    const isInt = /^[-+]?\d+$/.test(text);
    const band = literalBand(text, significand);
    /* A literal the author published earlier in the same derivation is an
     * intermediate, not a given: it was rounded on the way here, so it
     * carries that rounding even in the first link of a chain. */
    const inherited = !uncertain && band > 0 && known &&
      known.some((p) => matchesPublished(value, band, p));
    return {
      value,
      u: (uncertain || inherited) ? band : 0,
      isInt,
      isTen: text === '10'
    };
  }

  const node = parseExpression();
  ws();
  if (pos !== s.length) throw new Error('trailing input');
  if (!Number.isFinite(node.value)) throw new Error('not finite');
  return { value: node.value, u: node.u };
}

/* The value alone, for callers that do not care about the uncertainty. */
function evaluateArithmetic(expr) {
  return evaluateArithmeticDetailed(expr, false).value;
}

/* An expression counts as checkable only if it is built purely from
 * numbers, the four operations, powers, parentheses and pi.  Anything
 * else — a named variable, a unit, a function — is left alone. */
const NUMERIC_ONLY = /^[0-9+\-*/^().eEpi,\s]*$/;

function isNumericExpression(expr) {
  const s = expr.trim();
  if (!s) return false;
  if (!NUMERIC_ONLY.test(s)) return false;
  if (!/\d/.test(s)) return false;
  return true;
}

/* The shape of the denominator of a division: how many multiplications it
 * has at the top level, and nothing else.  A multiplication inside brackets
 * belongs to the bracketed group and does not count. */
function denominatorStars(expr, from) {
  let depth = 0;
  let stars = 0;
  for (let j = from + 1; j < expr.length; j++) {
    const c = expr[j];
    if (c === '(') { depth++; continue; }
    if (c === ')') { if (depth === 0) break; depth--; continue; }
    if (depth !== 0) continue;
    /* A sign that belongs to an exponent or to a scientific-notation
     * mantissa is part of the number, not an operator. */
    if (c === '+' || c === '-') {
      if (/[\^eE]/.test(expr[j - 1])) continue;
      break;
    }
    if (c === '*') stars++;
  }
  return stars;
}

/* Whether an expression can be read two ways.
 *
 * "1.2 × 10⁻³ / 3.0 × 10⁻³" is either (1.2 × 10⁻³)/(3.0 × 10⁻³) or
 * (1.2 × 10⁻³ / 3.0) × 10⁻³, and the two readings differ by a factor of
 * a million.  When both sides of the division are products, the text does
 * not say how the writer grouped them, so the claim cannot be re-derived
 * and is left alone rather than reported as wrong.
 *
 * A division whose numerator is a single factor is not ambiguous: there
 * the ordinary left-to-right reading is the only one a reader would
 * consider.  Neither is a division whose denominator is bracketed, since
 * the brackets settle the grouping. */
function hasAmbiguousDivision(expr) {
  let depth = 0;
  let termStars = 0;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '(') { depth++; continue; }
    if (ch === ')') { depth--; continue; }
    if (depth !== 0) continue;
    if (ch === '*') { termStars++; continue; }
    if (ch === '+' || (ch === '-' && !/[\^eE]/.test(expr[i - 1]))) { termStars = 0; continue; }
    if (ch !== '/') continue;
    const stars = denominatorStars(expr, i);
    if (stars > 0 && termStars > 0) return true;
    termStars = 0;
  }
  return false;
}

/* ------------------------------------------------------------------ *
 * Units
 *
 * Some expressions carry their units inside ("0.150 mol/L × 5.24 × 10⁻¹³ L"),
 * and some claims are unit conversions ("2.78 × 10⁻¹² F = 2.78 pF").  Both
 * are worth checking, and both need the units to be *understood* rather
 * than merely deleted: deleting them from both sides of a conversion leaves
 * 2.78 × 10⁻¹² next to 2.78 and invents a discrepancy that is not there.
 *
 * So the checker keeps track of which unit each side is written in and
 * compares the two sides in SI base units:
 *
 *     2.78 × 10⁻¹² F   →  2.78e-12 F
 *     2.78 pF           →  2.78e-12 F        ← the same quantity
 *
 * The factors below are written out here instead of being imported from
 * src/_shared/js/units.js, on purpose.  This file is the independent check
 * on the site's numbers; a checker that reads the site's own unit table
 * cannot catch a mistake in that table.
 *
 * Unit stripping itself is deliberately cautious:
 *
 *   - it is only attempted when the expression is not already plain
 *     arithmetic, so it can never spoil a claim that was already checkable;
 *   - multi-character units are removed wherever they follow a number;
 *   - a single-character unit is removed only at the very END of the
 *     expression, because a lone letter in the middle of an expression is
 *     far more likely to be a variable ("2D + 3") than a unit.
 *
 * A unit that could not be removed safely leaves the expression unchecked,
 * and the summary counts it as skipped.
 * ------------------------------------------------------------------ */

/* The size of each unit in SI base units: length m, mass kg, time s,
 * amount mol, concentration mol/m^3, charge C, capacitance F, voltage V,
 * energy J, power W, force N, pressure Pa, temperature K.
 *
 * Only single components are listed here.  A unit is often a compound —
 * "kJ mol^-1", "J/mol", "mol L^-1", "g L^-1 h^-1", "m^3/s" — and a
 * compound is read by `parseUnit`, which multiplies its components and
 * divides by those written with a negative exponent. */
const UNIT_FACTORS = {
  /* length */
  'm': 1, 'cm': 1e-2, 'mm': 1e-3, 'µm': 1e-6, 'um': 1e-6, 'nm': 1e-9,
  'Å': 1e-10, 'km': 1e3,
  /* volume */
  'L': 1e-3, 'dL': 1e-5, 'kL': 1, 'mL': 1e-6, 'µL': 1e-9, 'uL': 1e-9,
  'nL': 1e-12,
  /* mass */
  'kg': 1, 'g': 1e-3, 'mg': 1e-6, 'µg': 1e-9, 'ug': 1e-9, 'ng': 1e-12,
  't': 1e3,
  /* molar mass — one dalton is one gram per mole */
  'Da': 1e-3, 'kDa': 1,
  /* time */
  's': 1, 'ms': 1e-3, 'µs': 1e-6, 'us': 1e-6, 'ns': 1e-9, 'ps': 1e-12,
  'min': 60, 'h': 3600, 'hr': 3600, 'day': 86400, 'yr': 3.15576e7,
  /* amount */
  'mol': 1, 'moles': 1, 'mmol': 1e-3, 'µmol': 1e-6, 'umol': 1e-6,
  'nmol': 1e-9, 'pmol': 1e-12,
  /* concentration, in mol per m^3 — so a micromolar is 10^-3 mol/m^3,
   * not 10^-6: the table is per cubic metre, and a litre is a thousandth
   * of one.  Getting this wrong loses a factor of a thousand. */
  'M': 1e3, 'mM': 1, 'µM': 1e-3, 'uM': 1e-3, 'nM': 1e-6, 'pM': 1e-9,
  /* charge */
  'C': 1, 'mC': 1e-3, 'µC': 1e-6, 'nC': 1e-9, 'pC': 1e-12, 'fC': 1e-15,
  /* capacitance */
  'F': 1, 'mF': 1e-3, 'µF': 1e-6, 'nF': 1e-9, 'pF': 1e-12, 'fF': 1e-15,
  /* voltage, energy, power */
  'V': 1, 'mV': 1e-3, 'kV': 1e3, 'µV': 1e-6,
  'J': 1, 'kJ': 1e3, 'eV': 1.602176634e-19, 'meV': 1.602176634e-22,
  'kBT': 4.1e-21,
  'W': 1, 'kW': 1e3, 'mW': 1e-3, 'µW': 1e-6,
  /* force and pressure */
  'N': 1, 'mN': 1e-3, 'µN': 1e-6,
  'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'bar': 1e5, 'atm': 101325,
  /* temperature — only the absolute scale; see UNCHECKABLE_UNITS */
  'K': 1,
  /* frequency */
  'Hz': 1, 'kHz': 1e3, 'MHz': 1e6, 'GHz': 1e9,
  /* counts */
  'ions': 1, 'molecules': 1, 'atoms': 1, 'bases': 1, 'pairs': 1,
  'bp': 1, 'kb': 1, 'Mb': 1, 'GB': 1,
  /* percentages — dimensionless, but a percentage is a fraction of one */
  '%': 1e-2
};

/* Units whose size is not a plain scale, or whose symbol is ambiguous in
 * this course: reciprocals (mol^-1), the affine Celsius scale, and T / S /
 * H / Ω, which are as likely to be tesla, siemens or seconds as anything
 * else.  A claim that mentions one of them is left unchecked rather than
 * mis-checked. */
const UNCHECKABLE_UNITS = new Set([
  'mol^-1', 'mol⁻¹', 'molecules^-1', 'molecules⁻¹', 'kT',
  '°C', 'degC', 'T', 'S', 'H', 'Ω', 'Ω'
]);

/* Multi-character units that may appear after a number. */
const MULTI_UNITS = [
  'mol^-1', 'mol⁻¹', 'mol/L', 'mol/l', 'molecules^-1', 'molecules⁻¹',
  'molecules', 'moles', 'ions', 'atoms', 'molecules', 'bases', 'pairs',
  'm^2/s', 'm^3/s', 'm^2', 'm^3', 'mol', 'kg', 'mg', 'µg', 'ug', 'ng',
  'nm', 'µm', 'um', 'mm', 'cm', 'km', 'µL', 'uL', 'mL', 'dL', 'kL',
  'µs', 'us', 'ms', 'ns', 'ps', 'min', 'hr', 'h', 'day', 'yr',
  'kBT', 'kJ', 'kPa', 'MPa', '°C', 'degC', 'kDa',
  'MPa*s', 'mPa*s', 'Pa*s',
  'mV', 'kV', 'µV', 'mA', 'µA', 'kA', 'mF', 'µF', 'nF', 'pF', 'fF',
  'mC', 'µC', 'nC', 'pC', 'fC', 'mmol', 'µmol', 'nmol', 'pmol',
  'kHz', 'MHz', 'mM', 'µM', 'nM', 'pM', 'bp', 'kb', 'Mb', 'GB'
];

/* Single-character units, removed only from the end of an expression. */
const TRAILING_UNITS = ['C', 'F', 'V', 'A', 'J', 'N', 'W', 'T', 'S', 'g', 'm', 's', 'L', 'K', 'H', 'Ω', 'Ω'];

/* ------------------------------------------------------------------ *
 * Dimensions
 *
 * A scale factor is not enough to compare two quantities.  "1.2 x 10^-12 mol
 * = 6.1 x 10^-10 g" is a conversion between two different quantities that
 * needs a molar mass to check, and comparing the two numbers as if they
 * were the same quantity invents a discrepancy that is not there.
 *
 * So every unit also carries a dimension, as exponents over the base
 * quantities, and a claim whose two sides are not the same physical
 * quantity is left alone rather than mis-checked.  The dimensions are
 * written out here, like the factors, so that this file stays independent
 * of the site's own unit table.
 * ------------------------------------------------------------------ */

/* The base quantities: length, mass, time, temperature, amount of
 * substance, charge, voltage, and a separate marker for counts
 * (molecules, ions, bases), which are dimensionless but are not
 * interchangeable with anything else without a constant such as
 * Avogadro's number. */
const DIM_KEYS = ['L', 'M', 'T', 'X', 'N', 'Q', 'V', 'Z'];

function dim(overrides) {
  const d = {};
  for (const k of DIM_KEYS) d[k] = 0;
  for (const [k, v] of Object.entries(overrides || {})) d[k] = v;
  return d;
}

function dimAdd(a, b) {
  const out = dim();
  for (const k of DIM_KEYS) out[k] = a[k] + b[k];
  return out;
}

function dimEqual(a, b) {
  if (!a || !b) return false;
  for (const k of DIM_KEYS) if (a[k] !== b[k]) return false;
  return true;
}

/* The dimension of every unit in the table above.  The lists are built
 * from MICRO and from the plain ASCII names, so that the micro-prefixed
 * units cannot go out of step with the factor table above. */
const UNIT_DIMENSIONS = {};

function defineDimension(tokens, d) {
  for (const t of tokens) UNIT_DIMENSIONS[t] = d;
}

defineDimension(['m', 'cm', 'mm', MICRO + 'm', 'um', 'nm', '\u00C5', 'km'], dim({ L: 1 }));
defineDimension(['L', 'dL', 'kL', 'mL', MICRO + 'L', 'uL', 'nL'], dim({ L: 3 }));
defineDimension(['kg', 'g', 'mg', MICRO + 'g', 'ug', 'ng', 't'], dim({ M: 1 }));
defineDimension(['Da', 'kDa'], dim({ M: 1, N: -1 }));
defineDimension(['s', 'ms', MICRO + 's', 'us', 'ns', 'ps', 'min', 'h', 'hr', 'day', 'yr'], dim({ T: 1 }));
defineDimension(['K'], dim({ X: 1 }));
defineDimension(['mol', 'moles', 'mmol', MICRO + 'mol', 'umol', 'nmol', 'pmol'], dim({ N: 1 }));
defineDimension(['M', 'mM', MICRO + 'M', 'uM', 'nM', 'pM'], dim({ N: 1, L: -3 }));
defineDimension(['C', 'mC', MICRO + 'C', 'nC', 'pC', 'fC'], dim({ Q: 1 }));
defineDimension(['F', 'mF', MICRO + 'F', 'nF', 'pF', 'fF'], dim({ Q: 1, V: -1 }));
defineDimension(['V', 'mV', 'kV', MICRO + 'V'], dim({ V: 1 }));
defineDimension(['J', 'kJ', 'eV', 'meV', 'kBT'], dim({ M: 1, L: 2, T: -2 }));
defineDimension(['W', 'kW', 'mW', MICRO + 'W'], dim({ M: 1, L: 2, T: -3 }));
defineDimension(['N', 'mN', MICRO + 'N'], dim({ M: 1, L: 1, T: -2 }));
defineDimension(['Pa', 'kPa', 'MPa', 'bar', 'atm'], dim({ M: 1, L: -1, T: -2 }));
defineDimension(['Hz', 'kHz', 'MHz', 'GHz'], dim({ T: -1 }));
defineDimension(['ions', 'molecules', 'atoms', 'bases', 'pairs', 'bp', 'kb', 'Mb', 'GB'], dim({ Z: 1 }));
defineDimension(['%'], dim());

/* Read a unit as a product or quotient of components.
 *
 * A unit is written as components separated by a space, a slash or a star,
 * and a component may carry an exponent: "kJ mol^-1 K^-1", "J/mol",
 * "mol L^-1", "g L^-1 h^-1", "m^3/s", "Pa*s".  A component with a negative
 * exponent divides.
 *
 * Returns { factor, dim } \u2014 the size in SI base units and the dimension
 * of the quantity \u2014 or null when a component is not one this file knows,
 * or when the unit is one of the ambiguous ones. */
function parseUnit(token) {
  if (token == null) return { factor: 1, dim: dim() };
  const text = String(token).trim();
  if (!text) return { factor: 1, dim: dim() };
  if (UNCHECKABLE_UNITS.has(text)) return null;

  /* A percentage is a fraction of one. */
  if (text === '%') return { factor: 1e-2, dim: dim() };

  /* A "/" divides: "J/mol" is joules per mole, "mol/L" is moles per
   * litre.  A space multiplies: "kJ mol^-1" is kilojoules per mole, the
   * space joining two factors that the exponent then inverts. */
  const groups = text.split('/');
  let factor = 1;
  const d = dim();
  for (let gi = 0; gi < groups.length; gi++) {
    const sign = gi === 0 ? 1 : -1;
    for (const part of groups[gi].split(/[\s*]+/).filter(Boolean)) {
      const m = /^([A-Za-z\u03A9\u00B5\u00B0][A-Za-z0-9\u03A9\u00B5\u00B0]*)(?:\^([+-]?\d+))?$/.exec(part);
      if (!m) return null;
      const name = m[1];
      if (UNCHECKABLE_UNITS.has(name)) return null;
      const f = UNIT_FACTORS[name];
      const ud = UNIT_DIMENSIONS[name];
      if (typeof f !== 'number' || !isFinite(f) || !ud) return null;
      const exponent = (m[2] ? parseInt(m[2], 10) : 1) * sign;
      factor *= Math.pow(f, exponent);
      for (const k of DIM_KEYS) d[k] += ud[k] * exponent;
    }
  }
  return { factor, dim: d };
}

/* The dimension of a unit, or null when the unit is not one this file
 * knows about. */
function unitDimension(token) {
  if (token == null) return null;
  const u = parseUnit(token);
  return u ? u.dim : null;
}

/* The size of a unit in SI base units, or null when it is not known or
 * cannot be treated as a simple scale. */
function unitFactor(token) {
  if (token == null) return 1;
  const u = parseUnit(token);
  return u ? u.factor : null;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* Remove unit tokens from an expression, leaving the arithmetic.
 *
 * Returns { text, removed } where `removed` lists the unit tokens that
 * were taken out, in the order they were found, so the caller can work out
 * what unit the expression ended up in. */
function stripUnits(expr) {
  let s = expr;
  const removed = [];

  for (const u of MULTI_UNITS) {
    const re = new RegExp('(?<=\\d)\\s*' + escapeRegExp(u) + '(?![A-Za-z0-9])', 'g');
    s = s.replace(re, (match) => {
      removed.push(u);
      return ' ';
    });
  }

  /* A single-character unit at the very end only. */
  const trimmed = s.replace(/\s+$/, '');
  for (const u of TRAILING_UNITS) {
    if (trimmed.length > 1 && trimmed.endsWith(u)) {
      const head = trimmed.slice(0, -1);
      /* Only strip it if what is left could be arithmetic. */
      if (/[0-9)]\s*$/.test(head)) {
        s = head;
        removed.push(u);
        break;
      }
    }
  }

  return { text: s, removed };
}

/* The unit a published number is written in, if any.
 *
 * The token has to start the text that follows the number, and it has to
 * end at a word boundary, so that a word of prose is never mistaken for a
 * unit and a unit is never cut in half.
 *
 * A unit is often a compound — "kJ mol^-1", "mol L^-1", "g L^-1 h^-1" —
 * so the run of words after the number is read as far as it goes and
 * `unitOf` then picks the part of it that is the unit. */
function extractUnit(rest) {
  if (!rest) return null;
  const m = /^\s*(%|[A-Za-zΩµ°][A-Za-z0-9Ωµ°²³⁻^/·*\-]*(?:\s+[A-Za-zΩµ°][A-Za-z0-9Ωµ°²³⁻^/·*\-]*)*)/.exec(rest);
  if (!m) return null;
  const token = m[1];
  const after = rest.slice(m[0].length);
  if (/[A-Za-z0-9]/.test(after.charAt(0))) return null;
  return token;
}

/* The unit inside a run of words that follows a published number.
 *
 * The run may be a compound unit ("kJ mol^-1") and it may end in prose
 * ("100 ions each").  So the longest prefix of the run that this file
 * understands is taken to be the unit.  When no prefix is understood the
 * whole run is returned, which makes the claim unsafe — and a claim whose
 * unit cannot be read is skipped, never compared in the wrong scale. */
function unitOf(run) {
  if (!run) return null;
  if (parseUnit(run)) return run;
  const words = run.split(/\s+/);
  for (let n = words.length - 1; n >= 1; n--) {
    const candidate = words.slice(0, n).join(' ');
    if (parseUnit(candidate)) return candidate;
  }
  return run;
}

/* Try to read an expression as arithmetic: first as it stands, and only if
 * that fails, with its units removed.
 *
 * The result carries the unit the expression ended up in (as a factor to
 * SI base units) and whether any unit in it could not be handled.
 *
 * `uncertain` says whether the numbers in the expression were themselves
 * published — intermediates the author rounded on the way to the answer.
 * When it is true the result also carries the uncertainty those numbers
 * carry (see `evaluateArithmeticDetailed`).
 *
 * `known` is the list of numbers the author published earlier in the same
 * derivation.  A literal that repeats one of them is such an intermediate
 * even when it is the first link of its chain, and carries its rounding. */
function readExpression(expr, uncertain, known) {
  if (isNumericExpression(expr)) {
    if (hasAmbiguousDivision(expr)) return null;
    try {
      const read = evaluateArithmeticDetailed(expr, !!uncertain, known);
      return {
        value: read.value,
        u: read.u,
        factor: 1,
        dim: dim(),
        hasUnits: false,
        unsafe: false,
        stripped: false
      };
    } catch (err) {
      /* fall through to the unit-stripping attempt */
    }
  }
  const stripped = stripUnits(expr);
  if (stripped.text !== expr && isNumericExpression(stripped.text)) {
    if (hasAmbiguousDivision(stripped.text)) return null;
    let factor = 1;
    let unsafe = false;
    let d = dim();

    /* In a sum the units do not multiply: "7 x 24 h - 4 h" is a
     * difference of two times, not 24 hours multiplied by 4 hours.  The
     * terms can only be added when they are in the same unit, so the
     * factors have to agree, and when they do the unit is counted once.
     * A "-" inside an exponent is part of the number, not an operator. */
    const additive = /(?:\s|\))[+-](?=\s|\d)/.test(expr);

    if (additive) {
      let first = null;
      for (const token of stripped.removed) {
        const f = unitFactor(token);
        const ud = unitDimension(token);
        if (f === null || !ud) { unsafe = true; continue; }
        if (first === null) first = { f, d: ud };
        else if (f !== first.f || !dimEqual(ud, first.d)) unsafe = true;
      }
      if (first) { factor = first.f; d = first.d; }
    } else {
      for (const token of stripped.removed) {
        const f = unitFactor(token);
        if (f === null) unsafe = true;
        else factor *= f;
        const ud = unitDimension(token);
        if (!ud) unsafe = true;
        else d = dimAdd(d, ud);
      }
    }

    try {
      const read = evaluateArithmeticDetailed(stripped.text, !!uncertain, known);
      return {
        value: read.value,
        u: read.u,
        factor,
        dim: d,
        hasUnits: stripped.removed.length > 0,
        unsafe,
        stripped: true
      };
    } catch (err) {
      return null;
    }
  }
  return null;
}

/* ------------------------------------------------------------------ *
 * Claim extraction
 * ------------------------------------------------------------------ */

/* Pull every "expression = number" claim out of one string.
 *
 * The string is cut at the equality signs, and each neighbouring pair is
 * examined: the right-hand side must start with a plain number, and the
 * left-hand side must be a plain arithmetic expression.  Chains such as
 *
 *     V = 4/3·π(5 × 10⁻⁶)³ = 5.24 × 10⁻¹⁶ m³ = 5.24 × 10⁻¹³ L
 *
 * therefore contribute two checkable claims (the second one is skipped
 * because the left-hand side carries a unit). */
function extractClaims(text) {
  const claims = [];
  const normalised = normalise(text);
  if (!normalised.trim()) return claims;

  /* The arrow is used in chains as "… → N = …"; treat it as a separator
   * so it does not glue two expressions together. */
  const segments = normalised.split(/=|→/);

  /* The first link of a chain is the author's arithmetic applied to the
   * givens of the problem: the numbers in it were used exactly as they
   * were written.  Every later link is built from intermediates that were
   * themselves published, and were therefore rounded on the way to the
   * answer, so the numbers in it carry that rounding.
   *
   * A digit that belongs to a symbol does not start a link: "x_2" and
   * "log_{10}" are names, not quantities. */
  let firstLink = -1;
  for (let i = 0; i < segments.length; i++) {
    if (/(?<![A-Za-z_0-9])\d/.test(segments[i])) { firstLink = i; break; }
  }

  for (let i = 1; i < segments.length; i++) {
    const left = segments[i - 1].trim();
    const right = segments[i].trim();
    if (!left || !right) continue;

    const claimed = parseNumberLiteral(right);
    if (!claimed) continue;

    /* A right-hand side that is itself an expression — "= 6.5 + 1.0(2.0)"
     * — is a link in a chain, not a published value.  Checking the link
     * before it would set a carried-over value against the next term of
     * the derivation, which is a claim about nothing.  A "+" or "-" with
     * space on both sides is what tells an expression apart from a number
     * with a unit: the "-" of "m^-2" and the "+" of "10^+3" are part of
     * the number, not operators. */
    if (/(?:^|\s)[+-](?=\s|\d)/.test(claimed.rest)) continue;

    /* The same holds when the chain continues with a multiplication, a
     * division or a power: "= 6 × 10⁻⁸ / 10⁻³ = 6 × 10⁻⁵" publishes the
     * 10⁻⁵, and the 10⁻⁸ / 10⁻³ in between is a link.  A unit never
     * starts with one of these characters — "m³/s" starts with the unit
     * itself — so the operator cannot be mistaken for one. */
    if (/^\s*[*/^×÷]/.test(claimed.rest)) continue;

    /* The left-hand side has to contain a digit to be worth trying; whether
     * it can actually be read as arithmetic is decided later, when the
     * unit-stripping attempt has also been made. */
    if (!/\d/.test(left)) continue;

    /* The unit the published number is written in.  A unit that cannot be
     * handled (a reciprocal, the Celsius scale, an ambiguous symbol) makes
     * the claim unsafe rather than wrong: it is skipped, not failed. */
    const unit = unitOf(extractUnit(claimed.rest));
    const rightFactor = unit ? unitFactor(unit) : 1;

    /* Is the left-hand side itself a number the chain published a link
     * earlier?  "… = 268 min = 4.46 h" reuses a value the author had
     * already rounded on the way to the answer, so the comparison has to
     * allow for the rounding of that publication as well.
     *
     * Only a later link can be one: the first link of a chain starts from
     * the problem's givens, and a value the author states there ("C = 2.78
     * × 10⁻¹² F") is used exactly as written. */
    const laterLink = firstLink >= 0 && (i - 1) !== firstLink;
    let publishedLeft = null;
    if (laterLink && i >= 2) {
      const strippedLeft = stripUnits(left);
      const asText = strippedLeft.text.trim();
      if (/^[+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(asText)) {
        publishedLeft = parseNumberLiteral(asText);
      }
    }

    claims.push({
      left,
      right,
      claimed,
      unit,
      rightFactor,
      unsafe: rightFactor === null,
      /* True when the left-hand side is a later link of the chain, built
       * from intermediates the author had already rounded. */
      uncertain: laterLink,
      /* The published value the left-hand side repeats, when it repeats
       * one: it carries the rounding of that publication. */
      publishedLeft
    });
  }
  return claims;
}

/* ------------------------------------------------------------------ *
 * Comparing one claim
 * ------------------------------------------------------------------ */

/* Put both sides of a claim into the same unit and compare them.
 *
 * When both sides name a unit, each is converted to SI base units.  When
 * only one side names a unit, the other side is taken to be written in that
 * same unit — which is how a reader understands "= 7.86 × 10⁻¹⁴ mol" after
 * "n = 0.150 mol/L × 5.24 × 10⁻¹³ L".
 *
 * Returns null when the claim cannot be compared at all.
 *
 * `known` is the list of numbers published earlier in the same derivation;
 * a left-hand side that repeats one of them is built from an intermediate
 * the author had already rounded, and inherits that rounding. */
function compareClaim(claim, known) {
  const read = readExpression(claim.left, claim.uncertain, known);
  if (!read) return null;
  if (read.unsafe || claim.unsafe) return null;

  const fL = read.factor;
  const fR = claim.rightFactor;

  let effL;
  let effR;
  if (claim.unit === '%') {
    /* A percentage on the right is not a unit the other side can be
     * "written in": "0.02 = 2%" sets a plain fraction against a percentage
     * of one, so the left side keeps its own scale and only the right
     * side is scaled.  A physical quantity is not a fraction, so a left
     * side that carries a unit makes the claim incomparable. */
    if (read.hasUnits) return null;
    effL = 1; effR = fR;
  } else if (read.hasUnits && claim.unit) {
    /* Both sides name a quantity, so they can only be compared when they
     * are the same physical quantity: "1.2 x 10^-12 mol = 6.1 x 10^-10 g"
     * needs a molar mass to check, and comparing the numbers as if they
     * were the same quantity invents a discrepancy that is not there. */
    if (!dimEqual(read.dim, unitDimension(claim.unit))) return null;
    effL = fL; effR = fR;
  }
  else if (read.hasUnits) { effL = fL; effR = fL; }
  else if (claim.unit) { effL = fR; effR = fR; }
  else { effL = 1; effR = 1; }

  const computed = read.value * effL;
  const published = claim.claimed.value * effR;

  /* The band has two parts.  The first is the rounding of the published
   * number itself: it may be wrong by half a unit in the last place it
   * was written.  The second is the rounding the operands of the
   * left-hand side carry: when they are intermediates the author had
   * already published, their own rounding travels into the value
   * computed from them, and the computed value inherits it.
   *
   * A left-hand side that repeats a value the chain published a link
   * earlier is such an intermediate, so it carries that publication's
   * rounding as well — "268 min" was rounded on the way in, and the
   * comparison has to know it. */
  const operandBand = claim.publishedLeft
    ? Math.max(read.u, roundingBand(claim.publishedLeft))
    : read.u;
  const band = roundingBand(claim.claimed) * effR + operandBand * effL;
  const difference = Math.abs(computed - published);

  const result = {
    ok: difference <= band * 1.001 + 1e-300,
    difference,
    band,
    computed,
    published,
    leftUnits: read.hasUnits,
    rightUnit: claim.unit || null
  };

  /* A percentage on the right can be written two ways, and the text alone
   * does not say which of them the author meant:
   *
   *   "0.02 = 2%"        the left side is a fraction, the right a
   *                       percentage of one;
   *   "(120+70)/240 × 100 = 79.2%"
   *                       the left side is already a percentage number,
   *                       and the right is the same percentage.
   *
   * Reading only the first way turns the second into a false alarm of
   * seventy-eight units; reading only the second way turns the first into
   * a false alarm of 1.98.  So a percent claim is accepted when it holds
   * under either reading and rejected when it holds under neither. */
  if (claim.unit === '%' && !result.ok) {
    const altPublished = claim.claimed.value;            /* left already in percent */
    const altBand = roundingBand(claim.claimed) + operandBand * effL;
    const altDifference = Math.abs(computed - altPublished);
    if (altDifference <= altBand * 1.001 + 1e-300) {
      result.ok = true;
      result.difference = altDifference;
      result.band = altBand;
      result.published = altPublished;
    }
  }

  return result;
}

/* ------------------------------------------------------------------ *
 * Walking the content
 * ------------------------------------------------------------------ */

/* Every place a number is published.  Each entry gets a label so a
 * failure points at the exact card, step or question.
 *
 * The `scope` says which derivation the entry belongs to.  Steps of one
 * example, one formula card or one practice question form a single
 * derivation, and a later step of it may reuse a number an earlier step
 * published — a number that was rounded on the way there.
 *
 * The `given` flag marks the data of the problem.  A given is stated
 * exactly, so it is not an intermediate and carries no rounding. */
function collectMathsStrings(content) {
  const out = [];

  (content.formulas || []).forEach((f) => {
    const scope = `formula:${f.id}`;
    const we = f.workedExample || {};
    (we.steps || []).forEach((s, i) => out.push({ where: `formula "${f.id}" worked-example step ${i + 1}`, text: s, scope }));
    if (we.answer) out.push({ where: `formula "${f.id}" worked-example answer`, text: we.answer, scope });
  });

  (content.examples || []).forEach((e) => {
    const scope = `example:${e.id}`;
    (e.given || []).forEach((g, i) => out.push({ where: `example "${e.id}" given ${i + 1}`, text: g, scope, given: true }));
    (e.steps || []).forEach((s, i) => out.push({ where: `example "${e.id}" step ${i + 1}`, text: s.math || s.text || '', scope }));
    (e.verification || []).forEach((v, i) => out.push({ where: `example "${e.id}" verification ${i + 1}`, text: v, scope }));
    if (e.answer) out.push({ where: `example "${e.id}" answer`, text: e.answer, scope });
  });

  const exam = content.exam || {};
  (exam.practice || []).forEach((q) => {
    const scope = `practice:${q.id}`;
    (q.solutionSteps || []).forEach((s, i) => out.push({ where: `practice "${q.id}" step ${i + 1}`, text: s.math || s.text || '', scope }));
    if (q.answer) out.push({ where: `practice "${q.id}" answer`, text: q.answer, scope });
  });

  (exam.traps || []).forEach((t, i) => {
    const scope = `trap:${i + 1}`;
    if (typeof t === 'string') out.push({ where: `exam trap ${i + 1}`, text: t, scope });
    else if (t && typeof t.trap === 'string') out.push({ where: `exam trap ${i + 1}`, text: t.trap, scope });
  });

  return out;
}

/* ------------------------------------------------------------------ *
 * Self-test
 *
 * A checker that cannot fail is worse than no checker, because it reports
 * confidence it has not earned.  These cases prove the pipeline works:
 * a correct claim passes, a wrong one is caught, correct rounding is not
 * flagged, and an expression whose symbol is a variable rather than a unit
 * is left alone rather than mis-read.
 * ------------------------------------------------------------------ */

function checkClaim(text) {
  const claims = extractClaims(text);
  if (!claims.length) return { ok: null, reason: 'no claim extracted' };
  const claim = claims[claims.length - 1];
  const result = compareClaim(claim);
  if (!result) return { ok: null, reason: 'expression not readable' };
  return result;
}

/* Check a claim in a derivation that runs over several strings, the way
 * the content does: the numbers published in one step are available to the
 * next, so a step that reuses one of them inherits its rounding. */
function checkDerivation(strings) {
  const known = [];
  let result = null;
  for (const text of strings) {
    for (const claim of extractClaims(text)) {
      const r = compareClaim(claim, known);
      if (r) result = r;
      if (claim.claimed && isFinite(claim.claimed.value)) known.push(claim.claimed);
    }
  }
  if (!result) return { ok: null, reason: 'expression not readable' };
  return result;
}

function selfTest() {
  const cases = [
    {
      name: 'a correct claim passes',
      text: '(8.85 × 10⁻¹²)(5)(3.14 × 10⁻¹⁰)/(5 × 10⁻⁹) ≈ 2.78 × 10⁻¹² F',
      expect: true
    },
    {
      name: 'a wrong exponent is caught',
      text: '(8.85 × 10⁻¹²)(5)(3.14 × 10⁻¹⁰)/(5 × 10⁻⁹) ≈ 2.78 × 10⁻¹⁴ F',
      expect: false
    },
    {
      name: 'a dropped factor of two is caught',
      text: '(8.85 × 10⁻¹²)(5)(3.14 × 10⁻¹⁰)/(5 × 10⁻⁹) ≈ 5.56 × 10⁻¹² F',
      expect: false
    },
    {
      name: 'a number written to one significant figure is given its rounding band',
      text: '(100 × 10⁻⁶)²/(2 × 10⁻⁹) ≈ 10 s',
      expect: true
    },
    {
      name: 'mis-parenthesised division is caught',
      text: '10⁻⁸/2 × 10⁻⁹ = 5 × 10⁰ s',
      expect: false
    },
    {
      name: 'correct rounding to two significant figures is not flagged',
      text: '(1.95 × 10⁻¹³)/(1.60 × 10⁻¹⁹) = 1.2 × 10⁶',
      expect: true
    },
    {
      name: 'an expression with a variable is left alone',
      text: 'N = n·N_A = 4.7 × 10¹⁰ ions',
      expect: null
    },
    {
      name: 'a unit-carrying expression whose units cancel is checked',
      text: 'n = 0.150 mol/L × 5.24 × 10⁻¹³ L = 7.86 × 10⁻¹⁴ mol',
      expect: true
    },
    {
      name: 'a mistyped mantissa in a unit-carrying expression is caught',
      text: 'n = 0.150 mol/L × 5.24 × 10⁻¹³ L = 7.85 × 10⁻¹⁴ mol',
      expect: false
    },
    {
      name: 'a wrong value in a unit-carrying expression is caught',
      text: 'n = 0.150 mol/L × 5.24 × 10⁻¹³ L = 7.95 × 10⁻¹⁴ mol',
      expect: false
    },
    {
      name: 'a thousands-separated integer is read as one number',
      text: 'N = 4.7 × 10¹⁰ ions = 47 000 000 000 ions',
      expect: true
    },
    {
      name: 'a capacitance conversion is compared in base units',
      text: 'C = 2.78 × 10⁻¹² F = 2.78 pF',
      expect: true
    },
    {
      name: 'a wrong capacitance conversion is caught',
      text: 'C = 2.78 × 10⁻¹² F = 2.79 pF',
      expect: false
    },
    {
      name: 'a capacitance conversion off by a factor of ten is caught',
      text: 'C = 2.78 × 10⁻¹² F = 278 pF',
      expect: false
    },
    {
      name: 'a charge conversion is compared in base units',
      text: '|Q| = 1.95 × 10⁻¹³ C = 195 fC',
      expect: true
    },
    {
      name: 'a wrong charge conversion is caught',
      text: '|Q| = 1.95 × 10⁻¹³ C = 19.5 fC',
      expect: false
    },
    {
      name: 'a volume conversion is compared in base units',
      text: 'V = 5.2 × 10⁻¹⁶ m³ = 5.2 × 10⁻¹³ L',
      expect: true
    },
    {
      name: 'a wrong volume conversion is caught',
      text: 'V = 5.2 × 10⁻¹⁶ m³ = 5.2 × 10⁻¹⁴ L',
      expect: false
    },
    {
      name: 'a time conversion is compared in base units',
      text: 't = 5 s = 5000 ms',
      expect: true
    },
    {
      name: 'a wrong time conversion is caught',
      text: 't = 5 s = 4000 ms',
      expect: false
    },
    {
      name: 'LaTeX scientific notation is read in the right scale',
      text: '\\varepsilon_A = 1 - 0.999 = 1.0 \\times 10^{-3}',
      expect: true
    },
    {
      name: 'a wrong LaTeX exponent is caught',
      text: '\\varepsilon_A = 1 - 0.999 = 1.0 \\times 10^{-4}',
      expect: false
    },
    {
      name: 'a LaTeX fraction is read as a division',
      text: '\\frac{20}{1000} = 0.02',
      expect: true
    },
    {
      name: 'a wrong LaTeX fraction is caught',
      text: '\\frac{20}{1000} = 0.2',
      expect: false
    },
    {
      name: 'a percentage is compared against a plain fraction',
      text: '\\frac{20}{1000} = 0.02 = 2\\%',
      expect: true
    },
    {
      name: 'a LaTeX escaped space does not hide the unit',
      text: 't = 5\\ \\mathrm{s} = 5000\\ \\mathrm{ms}',
      expect: true
    },
    {
      name: 'a wrong value after a LaTeX escaped space is caught',
      text: 't = 5\\ \\mathrm{s} = 6000\\ \\mathrm{ms}',
      expect: false
    },
    {
      name: 'a LaTeX word space does not hide the unit',
      text: 't = 5\\ \\mathrm{s}\\quad = 5000\\ \\mathrm{ms}',
      expect: true
    },
    {
      name: 'a LaTeX long word space does not hide a claim',
      text: '\\qquad \\frac{20}{240}\\times 100 = 8.3\\%',
      expect: true
    },
    {
      name: 'a LaTeX thin space does not hide a percentage sign',
      text: 'x = 0.5 = 50\\,\\%',
      expect: true
    },
    {
      name: 'a wrong percentage after a LaTeX thin space is caught',
      text: 'x = 0.5 = 40\\,\\%',
      expect: false
    },
    {
      name: 'a percentage written against a percentage number is accepted',
      text: '\\frac{120+70}{240}\\times 100 = 79.2\\%',
      expect: true
    },
    {
      name: 'a wrong percentage written against a percentage number is caught',
      text: '\\frac{120+70}{240}\\times 100 = 89.2\\%',
      expect: false
    },
    {
      name: 'a unit the checker does not know leaves the claim alone',
      text: '\\bar{y} = \\frac{2.0 + 3.1 + 3.6 + 4.8 + 6.2}{5} = 3.94 \\times 10^{6}\\ \\text{cells/mL}',
      expect: null
    },
    {
      name: 'the middle of a chain of equalities is not a claim',
      text: '\\text{objective at } C = 1.0 = 6.5 + 1.0(2.0) = 8.5',
      expect: true
    },
    {
      name: 'a wrong final step of a chain is caught',
      text: '\\text{objective at } C = 1.0 = 6.5 + 1.0(2.0) = 9.5',
      expect: false
    },
    {
      name: 'a concentration conversion is compared in base units',
      text: 'c = 150 mM = 0.150 mol/L',
      expect: true
    },
    {
      name: 'a wrong concentration conversion is caught',
      text: 'c = 150 mM = 0.015 mol/L',
      expect: false
    },
    {
      name: 'a claim with an unhandleable unit is left alone',
      text: 'n_A = 6.02 × 10²³ mol⁻¹ = 6.02 × 10²³ per mole',
      expect: null
    },
    {
      name: 'a comma-separated thousands group is read as one number',
      text: 'W = 1,500 J = 1500 J',
      expect: true
    },
    {
      name: 'a wrong value after a comma-separated thousands group is caught',
      text: 'W = 1,500 J = 1600 J',
      expect: false
    },
    {
      name: 'a decimal comma is not read as a thousands group',
      text: 'x = 0,24 = 0.24',
      expect: null
    },
    {
      name: 'a space-separated thousands group is read as one number',
      text: 'x = 100 000 / 4096 = 24.4140625',
      expect: true
    },
    {
      name: 'a claim whose two sides are different physical quantities is left alone',
      text: 'n = 1.2 × 10⁻¹² mol = 6.1 × 10⁻¹⁰ g',
      expect: null
    },
    {
      name: 'the units in a sum are counted once, not multiplied',
      text: 't = 7 × 24 h − 4 h = 164 h',
      expect: true
    },
    {
      name: 'a LaTeX micro unit is read',
      text: 'r_f = 2.125 \\times 10^{-6}\\ \\mathrm{m} = 2.13\\ \\mu\\mathrm{m}',
      expect: true
    },
    {
      name: 'a wrong LaTeX micro value is caught',
      text: 'r_f = 2.125 \\times 10^{-6}\\ \\mathrm{m} = 2.14\\ \\mu\\mathrm{m}',
      expect: false
    },
    {
      name: 'a micro sign unit is read',
      text: 'r = 2.13 µm = 2130 nm',
      expect: true
    },
    {
      name: 'a wrong value that is one percent off is caught',
      text: 'x = 1.50 × 10³ × 2.00 × 10² = 3.03 × 10⁵',
      expect: false
    },
    {
      name: 'a chain of rounded intermediates is not flagged',
      text: 'x_2 = 0.96488 × 0.8 + 0.26268 × (-1.2) = 0.77190 - 0.31522 = 0.45669',
      expect: true
    },
    {
      name: 'a wrong value inside a chain of rounded intermediates is caught',
      text: 'x_2 = 0.96488 × 0.8 + 0.26268 × (-1.2) = 0.77190 - 0.31522 = 0.45660',
      expect: false
    },
    {
      name: 'a wrong value that is one percent off inside a chain is caught',
      text: 'x_2 = 0.96488 × 0.8 + 0.26268 × (-1.2) = 0.77190 - 0.31522 = 0.46122',
      expect: false
    },
    {
      name: 'a published intermediate that is reused carries its rounding',
      text: 'x = 7.644 × 35 min = 268 min = 4.46 h',
      expect: true
    },
    {
      name: 'a wrong value after a reused intermediate is caught',
      text: 'x = 7.644 × 35 min = 268 min = 4.50 h',
      expect: false
    },
    {
      name: 'a wrong value in the first link of a chain is caught',
      text: 'x = 3.00 × 2.00 = 6.10',
      expect: false
    },
    {
      name: 'an intermediate published in an earlier step carries its rounding',
      derivation: ['E = 12.96 mV × 2.3026 = +29.8 mV', "E' = 12.96 mV × 1.6094 = +20.9 mV", 'dE = 20.9 - 29.8 = -9.0 mV'],
      expect: true
    },
    {
      name: 'a wrong value after an intermediate published in an earlier step is caught',
      derivation: ['E = 12.96 mV × 2.3026 = +29.8 mV', "E' = 12.96 mV × 1.6094 = +20.9 mV", 'dE = 20.9 - 29.8 = -9.9 mV'],
      expect: false
    },
    {
      name: 'a rounded intermediate published in an earlier step is allowed for',
      derivation: ['A = 1.23456 × 10³ = 1234.6', 'B = 1234.6 - 1000.0 = 234.56'],
      expect: true
    },
    {
      name: 'a wrong value that is one percent off after an earlier intermediate is caught',
      derivation: ['A = 1.23456 × 10³ = 1234.6', 'B = 1234.6 - 1000.0 = 236.90'],
      expect: false
    }
  ];

  let failures = 0;
  for (const c of cases) {
    const got = c.derivation ? checkDerivation(c.derivation) : checkClaim(c.text);
    const passed = got.ok === c.expect;
    if (!passed) failures++;
    const detail = got.ok === null
      ? `left alone (${got.reason})`
      : `computed ${got.computed}, published ${got.published}, band ${got.band}`;
    console.log(`  ${passed ? '✓' : '✗'} ${c.name} — ${detail}`);
  }

  if (failures) {
    console.log(`\n${failures} self-test case(s) failed.`);
    process.exit(1);
  }
  console.log('\nAll self-test cases passed.');
}

/* ------------------------------------------------------------------ *
 * Main
 * ------------------------------------------------------------------ */

function main() {
  const argv = process.argv.slice(2);
  const only = (argv.find((a) => a.startsWith('--module=')) || '').split('=')[1];
  const verbose = argv.includes('--verbose');

  if (argv.includes('--self-test')) {
    selfTest();
    return;
  }

  const modules = MODULE_IDS
    .filter((id) => !only || id === only)
    .filter((id) => fs.existsSync(path.join(SRC, id, 'content.json')) ||
                   fs.existsSync(path.join(SRC, id, 'parts')));

  if (!modules.length) {
    console.log('No module content found to check.');
    return;
  }

  let checked = 0;
  let skipped = 0;
  const problems = [];

  for (const id of modules) {
    let content;
    try {
      content = require('./lib/modules.js').loadContent(path.join(SRC, id));
    } catch (err) {
      problems.push(`${id}: content could not be parsed — ${err.message}`);
      continue;
    }

    const strings = collectMathsStrings(content);
    let modChecked = 0;
    let modSkipped = 0;

    /* The numbers published so far in each derivation.  A later step that
     * reuses one of them was built from a value the author had already
     * rounded, so the comparison has to know it. */
    const published = new Map();

    for (const entry of strings) {
      let known = published.get(entry.scope);
      if (!known) { known = []; published.set(entry.scope, known); }

      const claims = extractClaims(entry.text);
      if (!claims.length) {
        /* Count a string with no checkable claim as skipped, but only if it
         * contains something number-like at all — otherwise a sentence with
         * no arithmetic is not a gap. */
        if (/\d/.test(entry.text)) {
          modSkipped++;
          if (verbose) console.log(`  -- skipped ${id}: ${entry.where} — ${entry.text.slice(0, 110)}`);
        }
        continue;
      }

      for (const claim of claims) {
        const result = compareClaim(claim, known);

        /* Remember what the author published here, so that a later step
         * which reuses it inherits its rounding.  The data of the problem
         * is not an intermediate: it is stated exactly.
         *
         * The publication is remembered even when the claim itself could
         * not be checked — the number is on the page either way, and a
         * step that reuses it inherits its rounding whether or not this
         * checker can verify the step that produced it. */
        if (!entry.given && claim.claimed && isFinite(claim.claimed.value)) {
          known.push(claim.claimed);
        }

        if (!result) {
          modSkipped++;
          if (verbose) console.log(`  -- skipped ${id}: ${entry.where} — ${claim.left.slice(0, 100)}`);
          continue;
        }
        if (!Number.isFinite(result.computed)) { modSkipped++; continue; }

        modChecked++;

        if (!result.ok) {
          problems.push(
            `${id}: ${entry.where}\n` +
            `      published: ${result.published}\n` +
            `      computed:  ${result.computed}\n` +
            `      from:      ${claim.left}\n` +
            `      difference ${result.difference.toExponential(3)} exceeds the rounding band ${result.band.toExponential(3)}\n` +
            `      text:      ${entry.text.replace(/\s+/g, ' ').slice(0, 300)}`
          );
        } else if (verbose) {
          console.log(`  ok ${id}: ${entry.where} — ${claim.left} = ${result.computed.toExponential(4)} (published ${result.published})`);
        }
      }
    }

    checked += modChecked;
    skipped += modSkipped;
    console.log(`${id}: ${modChecked} numeric claim(s) re-derived, ${modSkipped} string(s) skipped.`);
  }

  console.log(`\nRe-derived ${checked} numeric claims; skipped ${skipped} strings that could not be parsed as plain arithmetic.`);

  if (problems.length) {
    console.log(`\n${problems.length} published number(s) disagree with the arithmetic:\n`);
    problems.forEach((p) => console.log('  x ' + p));
    process.exit(1);
  }

  console.log('Every checkable published number agrees with its own arithmetic.');
}

/* The checker is also a module, so that the unit tests can drive the
 * pieces of it directly rather than only through the command line. */
if (require.main === module) main();

module.exports = {
  normalise,
  parseNumberLiteral,
  significantDigits,
  roundingBand,
  evaluateArithmetic,
  isNumericExpression,
  stripUnits,
  extractUnit,
  unitFactor,
  unitDimension,
  readExpression,
  extractClaims,
  compareClaim,
  checkClaim,
  checkDerivation,
  matchesPublished,
  collectMathsStrings
};
