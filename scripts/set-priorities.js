/* scripts/set-priorities.js — apply a recorded priority correction.
 *
 * Usage:
 *   node scripts/set-priorities.js --decisions=.work/priority-decisions.json [--dry]
 *
 * WHY THIS EXISTS
 *
 * The topic spine is the one thing on the site that tells a student where
 * to spend their revision time, so a priority that contradicts its own
 * evidence is a real defect.  Correcting it by hand in six JSON files is
 * six chances to fat-finger a field, so the correction is recorded in a
 * decisions file — topic, old priority, new priority, and the sentence that
 * justifies it — and applied mechanically.
 *
 * What this script guarantees:
 *
 *   - only the `priority` field of the named topic is touched; every other
 *     field of every other topic is written back byte-for-byte in content;
 *   - a topic that is not found, or whose priority is not the one the
 *     decision expects, is reported and skipped rather than "fixed" — the
 *     decision file and the spine are then out of step, which is a fact
 *     worth seeing, not smoothing over;
 *   - the file is written through a temporary file and renamed, so a reader
 *     never sees a half-written spine.
 *
 * The decisions file lives in .work/ because it is a record of this
 * particular correction, not part of the site's toolchain.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

/**
 * Apply a list of priority decisions to the topic spines under `root`.
 *
 * Exported so that the behaviour can be tested against a throwaway tree
 * rather than against the real module files.
 *
 * @param {string} root       the project root that holds src/<module>/topics.json
 * @param {Array}  decisions  each {module, topic, from?, to, reason?}
 * @param {object} opts       { dry: boolean, log: (msg) => void }
 * @returns {{applied:number, skipped:number, lines:string[]}}
 */
function applyDecisions(root, decisions, opts) {
  const options = opts || {};
  const log = options.log || ((m) => console.log(m));
  const dry = !!options.dry;
  const lines = [];

  const list = Array.isArray(decisions) ? decisions : (decisions.decisions || []);

  /* Group by module so each spine is read and written once. */
  const byModule = new Map();
  for (const d of list) {
    if (!d || !d.module || !d.topic || !d.to) {
      lines.push(`Skipping a malformed decision: ${JSON.stringify(d)}`);
      continue;
    }
    if (!byModule.has(d.module)) byModule.set(d.module, []);
    byModule.get(d.module).push(d);
  }

  let applied = 0;
  let skipped = 0;

  for (const [id, mods] of byModule) {
    const file = path.join(root, 'src', id, 'topics.json');
    if (!fs.existsSync(file)) {
      const msg = `${id}: no topics.json — ${mods.length} decision(s) skipped.`;
      lines.push(msg);
      log(msg);
      skipped += mods.length;
      continue;
    }

    const onDisk = JSON.parse(fs.readFileSync(file, 'utf8'));
    const topics = Array.isArray(onDisk) ? onDisk : (onDisk.topics || []);
    const byId = new Map(topics.map((t) => [t.id, t]));

    for (const d of mods) {
      const topic = byId.get(d.topic);
      if (!topic) {
        const msg = `${id}: topic "${d.topic}" is not in the spine — skipped.`;
        lines.push(msg);
        log(msg);
        skipped++;
        continue;
      }
      const current = String(topic.priority || '').toLowerCase();
      if (d.from && current !== String(d.from).toLowerCase()) {
        const msg = `${id}: topic "${d.topic}" is "${current}", not "${d.from}" as the decision expects — skipped.`;
        lines.push(msg);
        log(msg);
        skipped++;
        continue;
      }
      if (current === String(d.to).toLowerCase()) {
        const msg = `${id}: topic "${d.topic}" is already "${d.to}" — nothing to do.`;
        lines.push(msg);
        log(msg);
        continue;
      }
      if (!dry) topic.priority = d.to;
      const msg = `${id}: topic "${d.topic}" ${current} → ${d.to}${dry ? ' (dry run)' : ''}`;
      lines.push(msg);
      log(msg);
      applied++;
    }

    if (!dry) {
      const text = JSON.stringify(
        Array.isArray(onDisk) ? topics : Object.assign({}, onDisk, { topics }),
        null, 2) + '\n';
      /* Write through a temporary file and rename, so a reader never sees a
       * half-written spine. */
      const tmp = file + '.tmp';
      fs.writeFileSync(tmp, text);
      fs.renameSync(tmp, file);
    }
  }

  return { applied, skipped, lines };
}

module.exports = { applyDecisions };

/* ------------------------------------------------------------------ *
 * Command line
 * ------------------------------------------------------------------ */
if (require.main === module) {
  const argv = process.argv.slice(2);
  const decArg = (argv.find((a) => a.startsWith('--decisions=')) || '').split('=')[1];
  const dry = argv.includes('--dry');

  if (!decArg) {
    console.error('Usage: node scripts/set-priorities.js --decisions=<file> [--dry]');
    process.exit(2);
  }

  const decisionsPath = path.isAbsolute(decArg) ? decArg : path.join(ROOT, decArg);
  const decisions = JSON.parse(fs.readFileSync(decisionsPath, 'utf8'));
  const list = decisions.decisions || decisions;

  if (!Array.isArray(list) || !list.length) {
    console.error('The decisions file holds no decisions.');
    process.exit(2);
  }

  const out = applyDecisions(ROOT, list, { dry });
  console.log(`\n${dry ? 'Dry run: ' : ''}${out.applied} correction(s) applied, ${out.skipped} skipped.`);
}
