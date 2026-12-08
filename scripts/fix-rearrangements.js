/* scripts/fix-rearrangements.js — auto-generate missing variable rearrangements
 *
 * For each formula card, identifies variables that appear in the variables[]
 * array but have no entry in rearrangements[], and attempts to generate a
 * rearrangement by symbolically solving the main latex equation for that
 * variable.
 *
 * Handles simple multiplicative/divisive relationships of the form:
 *   Y = A * B / C,   Y = A / (B * C),   Y = A^n * B,   Y = A / B^n
 *
 * Skips formulas it cannot parse (reports them at the end).
 *
 * Usage: node scripts/fix-rearrangements.js [--apply]
 */

'use strict';

const fs = require('fs');
const path = require('path');

const L = require('./lib/modules.js');

const APPLY = process.argv.includes('--apply');

/* Explicit mathematical constants — never solve for these. */
const CONSTANTS = new Set([
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
  'pi', 'π', 'e', 'ln', 'log', 'ln2', 'log2', 'log10',
  '\\ln 2', '0.693', '2.303', '10000',
  '\\pi', '\\mathrm{e}', '\\ln 2', '\\log_{10}', '\\log_2'
]);

/* Chemical species and composite expressions that are not algebra variables. */
const NON_VARIABLES = new Set([
  'H_2O', 'C_6H_{12}O_6', 'C_2H_5OH', 'CH_4', 'CO_2', 'H_2', 'O_2',
  'CH_2{=}CHCOOH', 'CH_2{=}CHCOO^{-}', 'H^{+}',
  '\\mathrm{H}^{+}', '\\mathrm{SO_4^{2-}}', '\\mathrm{Fe^{2+}}',
  '\\mathrm{CO_2}', '\\mathrm{H_2}', '\\mathrm{CH_4}', '\\mathrm{O_2}',
  '\\mathrm{H_2O}', '\\mathrm{C_6H_{12}O_6}', '\\mathrm{C_2H_5OH}',
  'p^2', '2pq', 'q^2'
]);

function isConstant(symbol) {
  if (CONSTANTS.has(symbol)) return true;
  if (NON_VARIABLES.has(symbol)) return true;
  if (/[\{\}\[\]]/.test(symbol)) return true;
  if (/\^/.test(symbol)) return true;
  if (/[()]/.test(symbol)) return true;
  return false;
}

/* Strip LaTeX formatting commands from a symbol for comparison. */
function cleanSymbol(s) {
  return s
    .replace(/\\(mathrm|text|mathbf|mathbb)\{([^}]*)\}/g, '$2')
    .replace(/\\(,|\;|\:|\!|\>|\ )/g, '')
    .replace(/\\/g, '')
    .trim();
}

/* Strip outer parentheses from a term. */
function stripParens(term) {
  let t = term.trim();
  while (t.startsWith('(') && t.endsWith(')')) {
    let depth = 0;
    let balanced = true;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === '(') depth++;
      if (t[i] === ')') depth--;
      if (depth === 0 && i < t.length - 1) { balanced = false; break; }
    }
    if (!balanced) break;
    t = t.slice(1, -1).trim();
  }
  return t;
}

/* Extract the main LHS variable(s) from the latex equation. */
function extractLHS(latex) {
  const first = latex.split(/\\,|\\quad|\\qquad|\\;\\;/)[0];
  const m = first.match(/^\s*([^\s=,\u2248]+)\s*(=|\\approx|\\cong|\\sim)\s*/);
  if (!m) return null;
  return cleanSymbol(m[1]);
}

/* Simplify latex expression: remove formatting, convert fractions, convert
 * top-level spaces to * (multiplication), keep / for division. */
function simplifyLatex(expr) {
  let s = expr;
  s = s.replace(/\\(,|;|:|!|>|\\ )/g, '');
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '( $1 )/( $2 )');
  s = s.replace(/\\(mathrm|text|mathbf|mathbb)\{([^}]*)\}/g, '$2');
  s = s.replace(/\\([a-zA-Z]+)/g, '$1');
  s = s.replace(/\{\}/g, '');
  s = s.replace(/\\sqrt\{([^}]+)\}/g, 'sqrt($1)');
  s = s.replace(/\\quad|\\qquad/g, '');

  let result = '';
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') { depth++; result += ch; continue; }
    if (ch === ')') { depth--; result += ch; continue; }
    if (depth === 0 && ch === ' ') { result += '*'; continue; }
    result += ch;
  }
  return result.trim();
}

/* Split into top-level factors separated by * or /. */
function splitFactors(expr) {
  const factors = [];
  let depth = 0;
  let current = '';
  let op = '*';

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '(') { depth++; current += ch; continue; }
    if (ch === ')') { depth--; current += ch; continue; }
    if (depth === 0 && (ch === '*' || ch === '/')) {
      factors.push({ op, term: stripParens(current) });
      current = '';
      op = ch;
      continue;
    }
    current += ch;
  }
  if (current.trim()) factors.push({ op, term: stripParens(current) });
  return factors;
}

/* Escape a variable name for use in a RegExp. */
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* Generate LaTeX for solving for a target variable.
 * Returns the rearrangement LaTeX string or null.
 *
 * Algebra rules:
 *   Y = A * B / C  → solve for A (multiplied):  A = Y*C/B
 *   Y = A * B / C  → solve for C (divided):    C = A*B/Y
 *   Y = A / (B*C)  → solve for A (multiplied):  A = Y*B*C
 *   Y = A / (B*C)  → solve for B (divided):     B = A/(Y*C)
 */
function solveFor(latexRHS, simplifiedRHS, lhs, target, varSymbolMap) {
  const factors = splitFactors(simplifiedRHS);

  // Find the target factor and its op
  let targetFactorIdx = -1;
  let targetOp = '*';
  let targetPower = 1;
  for (let i = 0; i < factors.length; i++) {
    const f = factors[i];
    if (f.term === target) { targetFactorIdx = i; targetOp = f.op; targetPower = 1; break; }
    if (f.term.includes(target)) {
      const powMatch = f.term.match(new RegExp(escapeRe(target) + '\\^(\\d+)'));
      if (powMatch) { targetFactorIdx = i; targetOp = f.op; targetPower = parseInt(powMatch[1]); break; }
    }
  }

  if (targetFactorIdx === -1) return null;

  // Get the original LaTeX symbol for the target
  const targetLatex = varSymbolMap[target] || target;

  // Build numerator and denominator of the RHS
  const numTerms = [];
  const denTerms = [];

  if (targetOp === '*') {
    // Target is multiplied: Y goes in numerator, divided factors go in numerator,
    // other multiplied factors go in denominator
    numTerms.push(lhs);
    for (let i = 0; i < factors.length; i++) {
      if (i === targetFactorIdx) continue;
      const f = factors[i];
      if (f.op === '/') numTerms.push(f.term);
      else denTerms.push(f.term);
    }
  } else {
    // Target is divided: multiplied factors go in numerator, Y goes in denominator,
    // other divided factors go in denominator
    for (let i = 0; i < factors.length; i++) {
      if (i === targetFactorIdx) continue;
      const f = factors[i];
      if (f.op === '*') numTerms.push(f.term);
      else denTerms.push(f.term);
    }
    denTerms.push(lhs);
  }

  let rhs;
  if (targetPower === 1) {
    rhs = formatFraction(numTerms, denTerms, varSymbolMap);
  } else {
    rhs = '\\left(' + formatFraction(numTerms, denTerms, varSymbolMap) + '\\right)^{1/' + targetPower + '}';
  }

  return targetLatex + ' = ' + rhs;
}

/* Format terms as a LaTeX fraction: numerator * terms / denominator * terms. */
function formatFraction(numTerms, denTerms, symMap) {
  const num = numTerms.map(t => toLatexAtom(t, symMap)).join('\\,');
  const den = denTerms.map(t => toLatexAtom(t, symMap)).join('\\,');
  if (denTerms.length === 0) return num;
  if (numTerms.length === 0) return '\\frac{1}{' + den + '}';
  return '\\frac{' + num + '}{' + den + '}';
}

/* Convert a single term to its LaTeX atom form. */
function toLatexAtom(term, symMap) {
  if (symMap && symMap[term]) return symMap[term];
  if (term === 'Y') return 'Y';
  // Handle sqrt(A)
  const sqrtMatch = term.match(/^sqrt\((.+)\)$/);
  if (sqrtMatch) return '\\sqrt{' + sqrtMatch[1] + '}';
  // Handle exp(A)
  const expMatch = term.match(/^exp\((.+)\)$/);
  if (expMatch) return '\\exp{' + expMatch[1] + '}';
  // Handle ln(A)
  const lnMatch = term.match(/^ln\((.+)\)$/);
  if (lnMatch) return '\\ln{' + lnMatch[1] + '}';
  return term;
}

/* Main: process all formulas. */
function main() {
  const { modules } = L.loadAll();

  const changes = [];
  const skipped = [];

  for (const mod of modules) {
    const formulas = L.formulasOf(mod.content);
    const contentPath = path.join(mod.dir, 'content.json');
    let content;
    try { content = JSON.parse(fs.readFileSync(contentPath, 'utf8')); } catch (e) { continue; }

    const formulasArr = content.formulas || content.formulaCards || [];

    for (const f of formulasArr) {
      const latex = f.latex || '';
      const lhs = extractLHS(latex);
      const rhs = latex.split(/=|\\approx|\\cong|\\sim/)[1] || '';
      const simplifiedRHS = simplifyLatex(rhs);

      const vars = (f.variables || []).map(v => v.symbol);
      const existingRearrange = new Set((f.rearrangements || []).map(r => r.for));

      /* Map clean symbol → original LaTeX symbol for output formatting. */
      const varSymbolMap = {};
      for (const v of vars) varSymbolMap[cleanSymbol(v)] = v;

      for (const v of vars) {
        const cleanV = cleanSymbol(v);
        if (isConstant(v)) continue;
        if (cleanV === lhs) continue;
        if (existingRearrange.has(v)) continue;
        if (existingRearrange.has(cleanV)) continue;

        const solved = solveFor(rhs, simplifiedRHS, lhs, cleanV, varSymbolMap);
        if (solved) {
          changes.push({
            module: mod.meta.code,
            formula: f.id,
            name: f.name,
            variable: v,
            latex: solved,
            note: 'Solve for ' + cleanV
          });
        } else {
          skipped.push({ module: mod.meta.code, formula: f.id, variable: v, latex });
        }
      }
    }
  }

  console.log('=== Auto-generatable rearrangements: ' + changes.length + ' ===');
  for (const c of changes) {
    console.log('  ' + c.module + ':' + c.formula + ' — solve for ' + c.variable + ' → ' + c.latex);
  }
  console.log('\n=== Skipped (cannot auto-generate): ' + skipped.length + ' ===');
  for (const s of skipped) {
    console.log('  ' + s.module + ':' + s.formula + ' — ' + s.variable);
  }

  if (APPLY && changes.length > 0) {
    const byModule = {};
    for (const c of changes) {
      if (!byModule[c.module]) byModule[c.module] = [];
      byModule[c.module].push(c);
    }

    for (const mod of modules) {
      const modChanges = byModule[mod.meta.code];
      if (!modChanges) continue;
      const contentPath = path.join(mod.dir, 'content.json');
      const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
      const formulasArr = content.formulas || content.formulaCards || [];

      for (const f of formulasArr) {
        const fChanges = modChanges.filter(c => c.formula === f.id);
        if (fChanges.length === 0) continue;
        if (!f.rearrangements) f.rearrangements = [];
        for (const c of fChanges) {
          f.rearrangements.push({
            for: c.variable,
            latex: c.latex,
            note: c.note
          });
        }
      }

      fs.writeFileSync(contentPath, JSON.stringify(content, null, 2) + '\n');
      console.log('Updated ' + contentPath);
    }
  }
}

main();
