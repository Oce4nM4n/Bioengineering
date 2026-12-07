# TODO — remaining work for the 27020 Bioengineering exam-prep site

Source: `docs/FIX_REPORT_MODULES_BIO1_TO_BIO6.md` (Phase 1–3 fix list) + findings from the full-site verification session (2026-12-08).

None of these block the site — `npm run validate`, `npm run audit`, `npm run check:content`, `npm run check:numbers`, `npm run build` (0 broken links), and `npm test` (161/161) all pass. These are improvement items to tackle only when explicitly requested.

## Phase 1 — data fixes

- [ ] **Add exam-ID mapping table** (`bioX-q-*` → real `ex-i*`/`ex-q*` IDs from `source-items.json`). Cross-module issue CX-1: `topics.json` uses invented `bioX-q-*` examIds that don't resolve to real exam IDs. No mapping table exists today.
- [ ] **Remove phantom exam IDs from zero-exam topics** — topics with `examIds` pointing at non-existent exams.
- [ ] **Wire orphaned/misassigned calculator/sim references** — `calculatorIds`/`simIds` in `topics.json`/`content.json` that don't point to an implemented calculator/simulation file.
- [ ] **Add glossary files** for all six modules — manifest lists no research reports at `docs/modules/bio1.md` … `bio6.md`; per-module `glossary.json` may also be missing/empty.

## Phase 2 — content gaps

- [ ] **Add forward `examIds`/`quizIds` to worked examples** — examples not forward-traced to exam/practice items.
- [ ] **Symbol/unit audit on unverified formula topics** — confirm every formula's symbols and units match the unit registry (`units.js`).
- [ ] **Add `neverQuantified`/`neverPractised` flags** to topics that should never be quantified or practised (data-quality flags used by the builder).
- [ ] **Document `s-XX` → `batch-XX` slide mapping (BIO4)** — BIO4 source is a PPTX; slide numbering needs a documented mapping.

## Phase 3 — polish / consistency

- [ ] **Reconcile `module.json` vs `topics.json` priority contradictions** — per-module priority (High/Medium/Low) counts disagree between the two files in some modules.
- [ ] **Fix `docs/PROJECT_MANIFEST.md` stale pointer** — line 238 references `docs/TEST_RESULTS.md` which does not exist. Either generate that file from test output or remove the pointer.
- [ ] **Fix remaining mark-costing substantive errors** — any remaining incorrect numerical claims not caught by `check:numbers` (that check re-derives 1,498 claims and all agree, so this is a residual sweep).

## Verification already complete (do not redo)

- `npm run validate` — 0 errors/warnings, all 6 modules
- `npm run audit` — 6 modules / 68 calculators / 25 sims, all pass
- `npm run check:content` — 338 files OK
- `npm run check:numbers` — 1,498 claims re-derived, all agree
- `npm run build` — 6 modules / 60 topics / 166 formulas / 186 examples / 68 calculators / 25 simulations / 257 practice / 1,604 search records / 2,612 links, 0 broken
- `npm test` — 161 tests, 161 pass, 0 fail
- Three previously-flagged HIGH issues already fixed in source (BIO6 soft-margin clipping, BIO1 Poiseuille formula + typo note, BIO3 entropy units). Duplicate `ex-i` IDs grep clean.

## Notes

- Do not start any of the above without explicit user confirmation — per project rule, tangential/old work is not initiated unprompted.
- Working tree is clean except for pre-existing untracked `src/CROSS-MODULE-REPORT.html` (left as-is).