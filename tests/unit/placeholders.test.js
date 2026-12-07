/* placeholders.test.js — the placeholder scan must catch unfinished content
 * without punishing finished content that merely *talks about* a stub.
 *
 * The scan exists so that no formula card is left saying "to be added".  But
 * the same words occur in perfectly finished prose:
 *
 *   - "Hydrogen ions still to be added: the 2100 concentration minus the
 *     1751 concentration."   — a mass balance, not a stub.
 *   - "every one renders as the placeholder ##.##% or ###%."  — a lecture
 *     slide quoted exactly, and a warning not to quote it.
 *
 * Both were flagged by the first version of the scan, which matched the
 * marker word anywhere in the string.  That is the wrong way round: the scan
 * has to tell "this string IS a stub" from "this string MENTIONS one".
 *
 * The rule under test:
 *   - unambiguous markers (TODO, TBD, FIXME, XXX, lorem ipsum, coming soon,
 *     "as an AI", "dummy text", "[insert ...]") are always stubs;
 *   - "placeholder" is a stub unless the marker is immediately followed by an
 *     artefact rendering such as ##.##% — quoting an artefact is not being
 *     one;
 *   - "to be added" is a stub when it ends its sentence, or when it is a
 *     short note of the shape "to be added: <what to write>".
 */
const test = require('node:test');
const assert = require('node:assert/strict');

const { findPlaceholders } = require('../../scripts/lib/placeholders.js');

const labels = (s) => findPlaceholders(s).map((p) => p.label);

/* ---- the stubs: these must be caught ---------------------------- */

test('an explicit TODO is caught', () => {
  assert.deepEqual(labels('TODO'), ['TODO']);
});

test('a TODO with a note after it is caught', () => {
  assert.deepEqual(labels('TODO: add the derivation of the Nernst equation'), ['TODO']);
});

test('a bare "to be added" is caught', () => {
  assert.deepEqual(labels('to be added'), ['to be added']);
});

test('"to be added" at the end of a sentence is caught', () => {
  assert.deepEqual(labels('The detailed derivation is to be added.'), ['to be added']);
});

test('a short "to be added: ..." note is caught', () => {
  assert.deepEqual(labels('to be added: the derivation'), ['to be added']);
});

test('a bare "placeholder" is caught', () => {
  assert.deepEqual(labels('placeholder'), ['placeholder']);
});

test('"placeholder for the diagram" is caught', () => {
  assert.deepEqual(labels('placeholder for the diagram'), ['placeholder']);
});

test('the unambiguous markers are caught', () => {
  assert.deepEqual(labels('TBD'), ['TBD']);
  assert.deepEqual(labels('FIXME'), ['FIXME']);
  assert.deepEqual(labels('XXX'), ['XXX']);
  assert.deepEqual(labels('lorem ipsum dolor sit amet'), ['lorem ipsum']);
  assert.deepEqual(labels('coming soon'), ['coming soon']);
  assert.deepEqual(labels('as an AI, I cannot do that'), ['as an AI']);
  assert.deepEqual(labels('dummy value 3'), ['dummy text']);
  assert.deepEqual(labels('[insert the reaction here]'), ['insert marker']);
});

/* ---- the false positives: these must NOT be caught -------------- */

test('a mass-balance step that says ions are "to be added" is not a stub', () => {
  const s = 'Hydrogen ions still to be added: the 2100 concentration minus the 1751 concentration.';
  assert.deepEqual(labels(s), []);
});

test('prose that quotes a literal placeholder artefact is not a stub', () => {
  const s = 'Trap: the Vevox poll readouts are all 0 % before voting and the literal placeholder ##.##% afterwards, so no vote share may be quoted.';
  assert.deepEqual(labels(s), []);
});

test('prose that warns against quoting a placeholder artefact is not a stub', () => {
  const s = 'Do not quote poll percentages: every one renders as the placeholder ##.##% or ###%.';
  assert.deepEqual(labels(s), []);
});

test('prose that quotes a placeholder artefact mid-sentence is not a stub', () => {
  const s = "A GA is not a model of biology: it optimises the fitness function you wrote. Every Vevox readout is 0 % before voting or the literal placeholder '##.##%' afterwards, so no vote share may be quoted.";
  assert.deepEqual(labels(s), []);
});

/* ---- the boundaries --------------------------------------------- */

test('the scan finds every occurrence, not just the first', () => {
  const s = 'TODO: one. TODO: two.';
  assert.equal(findPlaceholders(s).length, 2);
});

test('the scan reports where the marker is, so the error can point at it', () => {
  const s = 'A TODO here';
  const hits = findPlaceholders(s);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].label, 'TODO');
  assert.equal(hits[0].index, 2);
});

test('a stub in one sentence and a false positive in another are told apart', () => {
  const s = 'Hydrogen ions still to be added: the 2100 concentration minus the 1751 concentration. The rest is to be added.';
  assert.deepEqual(labels(s), ['to be added']);
});

test('clean prose is clean', () => {
  assert.deepEqual(labels('The membrane area is A = 4πr² = πd² for a cell of 10 µm diameter.'), []);
  assert.deepEqual(labels(''), []);
});
