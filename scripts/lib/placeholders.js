/* placeholders.js — find unfinished content in a piece of prose.
 *
 * The scan exists so that no formula card is left saying "to be added".  The
 * difficulty is that the same words occur in perfectly finished prose:
 *
 *   "Hydrogen ions still to be added: the 2100 concentration minus the 1751
 *    concentration."                        — a mass balance, not a stub.
 *   "every one renders as the placeholder ##.##% or ###%."  — a lecture
 *    slide quoted exactly, and a warning not to quote it.
 *
 * So the question is never "does this word occur" but "is this string a
 * stub".  Two rules do the work:
 *
 *   - Unambiguous markers (TODO, TBD, FIXME, XXX, lorem ipsum, coming soon,
 *     "as an AI", "dummy text", "[insert ...]") are never ordinary English
 *     in a course site, so any occurrence is a stub.
 *
 *   - "placeholder" is a stub unless the marker is immediately followed by an
 *     artefact rendering such as ##.##%.  Quoting an artefact is not being
 *     one; that is exactly the sentence that tells a student not to quote
 *     the slide's own placeholder.
 *
 *   - "to be added" is a stub when it ends its sentence ("the derivation
 *     will be added.") or when it is a short note of the shape "to be
 *     added: <what to write>".  When something else follows in the same
 *     sentence — a colon and a finished explanation — the prose is done.
 *
 * The rules are pinned by tests/unit/placeholders.test.js.
 */
'use strict';

/* Markers that cannot be ordinary prose in a course site. */
const UNAMBIGUOUS = [
  { re: /\bTODO\b/, label: 'TODO' },
  { re: /\bTBD\b/, label: 'TBD' },
  { re: /\bFIXME\b/, label: 'FIXME' },
  { re: /\bXXX\b/, label: 'XXX' },
  { re: /lorem ipsum/i, label: 'lorem ipsum' },
  { re: /coming soon/i, label: 'coming soon' },
  { re: /as an ai\b/i, label: 'as an AI' },
  { re: /\bdummy (text|value|data)/i, label: 'dummy text' },
  { re: /\[\s*(insert|add) [^\]]*\]/i, label: 'insert marker' }
];

/* Markers that occur in finished prose as well as in stubs. */
const AMBIGUOUS = [
  { re: /\bplaceholder\b/i, label: 'placeholder' },
  { re: /to be (added|written|completed)/i, label: 'to be added' }
];

/* How far past a "placeholder" an artefact rendering may sit and still count
 * as the marker being *used* to point at one. */
const ARTEFACT_WINDOW = 80;

/* A stub note of the shape "to be added: ..." is short.  A finished
 * sentence that happens to contain the words is not. */
const NOTE_MAX_LENGTH = 80;

/* Split into sentences.  The break needs whitespace after the punctuation so
 * that "##.##%" is not torn in half by its own full stop. */
function splitSentences(text) {
  const out = [];
  let start = 0;
  const re = /(?<=[.!?;])\s+/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    out.push({ text: text.slice(start, m.index), start });
    start = m.index + m[0].length;
  }
  out.push({ text: text.slice(start), start });
  return out;
}

function sentenceAt(sentences, index) {
  for (let i = sentences.length - 1; i >= 0; i--) {
    if (index >= sentences[i].start) return sentences[i];
  }
  return sentences[0];
}

/* "placeholder" is real prose when it points at an artefact: the marker is
 * followed closely by something like ##.##% or ###%. */
function placeholderIsStub(text, endOfMatch) {
  const after = text.slice(endOfMatch, endOfMatch + ARTEFACT_WINDOW);
  return after.indexOf('#') === -1;
}

/* "to be added" is a stub when nothing else follows it in its sentence, or
 * when it is a short note naming what still has to be written. */
function toBeAddedIsStub(text, index, endOfMatch) {
  const sentences = splitSentences(text);
  const sentence = sentenceAt(sentences, index);
  const rest = sentence.text.slice(endOfMatch - sentence.start);

  if (/^[\s.,;:!?)*—–-]*$/.test(rest)) return true;              /* it ends the sentence */
  if (/^\s*:/.test(rest) && sentence.text.length <= NOTE_MAX_LENGTH) return true; /* a short "to be added: ..." note */
  return false;
}

/**
 * Every placeholder marker in a string.
 *
 * @param {string} text
 * @returns {{label: string, index: number}[]} in the order they occur
 */
function findPlaceholders(text) {
  if (typeof text !== 'string' || text === '') return [];
  const hits = [];

  for (const p of UNAMBIGUOUS) {
    const re = new RegExp(p.re.source, p.re.flags.indexOf('g') === -1 ? p.re.flags + 'g' : p.re.flags);
    let m;
    while ((m = re.exec(text)) !== null) {
      hits.push({ label: p.label, index: m.index });
      if (m[0].length === 0) re.lastIndex++;
    }
  }

  for (const p of AMBIGUOUS) {
    const re = new RegExp(p.re.source, p.re.flags.indexOf('g') === -1 ? p.re.flags + 'g' : p.re.flags);
    let m;
    while ((m = re.exec(text)) !== null) {
      const end = m.index + m[0].length;
      const stub = p.label === 'placeholder'
        ? placeholderIsStub(text, end)
        : toBeAddedIsStub(text, m.index, end);
      if (stub) hits.push({ label: p.label, index: m.index });
      if (m[0].length === 0) re.lastIndex++;
    }
  }

  hits.sort((a, b) => a.index - b.index);
  return hits;
}

module.exports = { findPlaceholders, UNAMBIGUOUS, AMBIGUOUS };
