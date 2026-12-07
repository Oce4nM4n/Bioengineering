'use strict';
/* Add forward examIds to worked examples missing them.
 * For each example without examIds, merge the examListIds of its topicIds
 * (from topics.json) and insert as examIds after formulaIds.
 * Skips examples whose merged examListIds is empty (non-examinable topics).
 */

const fs = require('fs');
const path = require('path');

const ROOT = '/Users/ayushman/02-Resources/Bioengineering/Content';
const MODULES = ['bio1', 'bio2', 'bio4', 'bio5', 'bio6'];

let totalMissing = 0;
let totalAdded = 0;
let totalSkippedEmpty = 0;

for (const mod of MODULES) {
  const topics = JSON.parse(fs.readFileSync(path.join(ROOT, `src/${mod}/topics.json`), 'utf8'));
  const examListByTopic = {};
  for (const t of topics) {
    examListByTopic[t.id] = t.examListIds || [];
  }

  const dir = path.join(ROOT, `src/${mod}/parts`);
  const files = fs.readdirSync(dir).filter(f => f.startsWith('examples-') && f.endsWith('.json')).sort();

  for (const file of files) {
    const filePath = path.join(dir, file);
    const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let changed = false;

    for (const ex of content.examples) {
      if (ex.examIds && ex.examIds.length > 0) continue; // already has examIds

      const merged = [];
      const seen = new Set();
      for (const tid of (ex.topicIds || [])) {
        for (const id of (examListByTopic[tid] || [])) {
          if (!seen.has(id)) { seen.add(id); merged.push(id); }
        }
      }

      if (merged.length === 0) { totalSkippedEmpty++; continue; }

      // Insert examIds after formulaIds (or after topicIds if no formulaIds),
      // preserving key order.
      const ordered = {};
      let inserted = false;
      for (const [k, v] of Object.entries(ex)) {
        ordered[k] = v;
        if (!inserted && k === 'formulaIds') {
          ordered.examIds = merged;
          inserted = true;
        }
      }
      if (!inserted) {
        ordered.examIds = merged;
      }
      // Replace the example object in place with re-keyed version.
      Object.keys(ex).forEach(k => delete ex[k]);
      for (const [k, v] of Object.entries(ordered)) ex[k] = v;
      changed = true;
      totalAdded++;
      totalMissing++;
    }

    if (changed) {
      fs.writeFileSync(filePath, JSON.stringify(content, null, 2) + '\n');
    }
  }
}

console.log('Examples missing examIds:', totalMissing);
console.log('examIds added:', totalAdded);
console.log('Skipped (empty examListIds):', totalSkippedEmpty);
